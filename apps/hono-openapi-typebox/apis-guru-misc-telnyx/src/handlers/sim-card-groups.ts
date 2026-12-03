import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SIMCardGroupCreateSchema,
  SIMCardGroupPatchSchema,
  CreateSimCardGroupResponseResponse,
  DeleteSimCardGroupResponseResponse,
  GenericErrorResponseResponse,
  GetAllSimCardGroupsResponseResponse,
  GetSimCardGroupResponseResponse,
  SIMCardGroupActionResponseResponse,
  UpdateSimCardGroupResponseResponse,
} from '../components'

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

export const simCardGroupsHandler = new Hono()
  .get(
    '/sim_card_groups',
    describeRoute({
      description: 'Get all SIM card groups belonging to the user that match the given filters.',
      operationId: 'SimCardGroupsGetAll',
      responses: {
        '200': GetAllSimCardGroupsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Get all SIM card groups',
      tags: ['SIM Card Groups'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[name]': Type.Optional(
            Type.String({ format: 'uuid', examples: ['My Test Group'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups',
    describeRoute({
      description: 'Creates a new SIM card group object',
      operationId: 'SimCardGroupsPost',
      responses: {
        '200': CreateSimCardGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator('json', toStandardSchemaV1(SIMCardGroupCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_card_groups/:id',
    describeRoute({
      description: 'Returns the details regarding a specific SIM card group',
      operationId: 'SimCardGroupsGet',
      responses: { '200': GetSimCardGroupResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Get SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_card_groups/:id',
    describeRoute({
      description: 'Permanently deletes a SIM card group',
      operationId: 'SimCardGroupDelete',
      responses: {
        '200': DeleteSimCardGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sim_card_groups/:id',
    describeRoute({
      description: 'Updates a SIM card group',
      operationId: 'SimCardGroupUpdate',
      responses: {
        '200': UpdateSimCardGroupResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SIMCardGroupPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/remove_private_wireless_gateway',
    describeRoute({
      description:
        "This action will asynchronously remove an existing Private Wireless Gateway definition from a SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic handled by Telnyx's default mobile network configuration.",
      operationId: 'RemoveSIMCardGroupPrivateWirelessGateway',
      responses: {
        '202': SIMCardGroupActionResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Request Private Wireless Gateway removal from SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/set_private_wireless_gateway',
    describeRoute({
      description:
        "This action will asynchronously assign a provisioned Private Wireless Gateway to the SIM card group. Completing this operation defines that all SIM cards in the SIM card group will get their traffic controlled by the associated Private Wireless Gateway. This operation will also imply that new SIM cards assigned to a group will inherit its network definitions. If it's moved to a different group that doesn't have a Private Wireless Gateway, it'll use Telnyx's default mobile network configuration.",
      operationId: 'SetSIMCardGroupPrivateWirelessGateway',
      responses: {
        '202': SIMCardGroupActionResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Request Private Wireless Gateway assignment for SIM card group',
      tags: ['SIM Card Groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          private_wireless_gateway_id: Type.String({
            format: 'uuid',
            description: 'The identification of the related Private Wireless Gateway resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
