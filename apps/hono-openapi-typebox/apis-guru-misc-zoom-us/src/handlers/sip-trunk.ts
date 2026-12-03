import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sipTrunkHandler = new Hono().get(
  '/sip_trunk/numbers',
  describeRoute({
    description:
      "With SIP-connected audio, Zoom establishes a SIP trunk (a network connection specifically designed to make and deliver phone calls) over a direct and private connection between the customer’s network and the Zoom cloud. Meeting participants that dial into a meeting or have the meeting call them, and are On-Net from the perspective of the customers' IP telephony network, will be connected over this trunk rather than over the PSTN. <br><br>Use this API to list all the numbers that are configured for SIP Connected Audio in a Zoom Account.\n\n**Prerequisites:**<br>\n* Pro or a higher account with SIP Connected Audio plan enabled.\n* The account must be a master account<br>\n**Scopes:** `sip_trunk:master`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`",
    operationId: 'listSipTrunkNumbers',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: { phone_numbers: [{ country: 'US', number: '45345545' }], total_records: 1 },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  phone_numbers: Type.Optional(
                    Type.Array(
                      Type.Object({
                        country: Type.Optional(
                          Type.String({ description: 'Country ID (example: US)' }),
                        ),
                        number: Type.Optional(Type.String({ description: 'Phone number' })),
                      }),
                    ),
                  ),
                  total_records: Type.Optional(
                    Type.Integer({ description: 'Total number of records returned.' }),
                  ),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  phone_numbers: Type.Optional(
                    Type.Array(
                      Type.Object({
                        country: Type.Optional(
                          Type.String({ description: 'Country ID (example: US)' }),
                        ),
                        number: Type.Optional(Type.String({ description: 'Phone number' })),
                      }),
                    ),
                  ),
                  total_records: Type.Optional(
                    Type.Integer({ description: 'Total number of records returned.' }),
                  ),
                }),
              ),
            ),
          },
        },
        description: '* **HTTP Status Code:** `200` **OK**<br>\nList of numbers returned.',
      },
      '404': {
        description:
          '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `2001`<br>\nThis account does not exist or does not belong to this master account.\nThis account does not exist or does not belong to you.',
      },
    },
    security: [{ OAuth: [] }],
    summary: 'List SIP trunk numbers',
    tags: ['SIP Connected Audio'],
  }),
  (c) => { throw new Error('Not implemented') },
)
