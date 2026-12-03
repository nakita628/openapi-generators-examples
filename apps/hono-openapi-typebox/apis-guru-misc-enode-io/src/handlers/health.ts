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

export const healthHandler = new Hono()
  .get(
    '/health/ready',
    describeRoute({
      description:
        'Gets the combined health status of the service and all functionalities and dependencies.',
      operationId: 'getHealthReady',
      responses: {
        '204': { content: {}, description: 'All functionalities are operating nominally' },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'At least one functionality of the system is not operating nominally',
                  }),
                ),
              ),
            },
          },
          description: 'At least one functionality of the system is not operating nominally',
        },
      },
      summary: 'Check Service Readiness',
      tags: ['Service Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/vendors',
    describeRoute({
      description: 'List the supported vendors and their current status.',
      operationId: 'getHealthVendors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        displayName: Type.Optional(
                          Type.String({
                            description: 'Displayable name of the Vendor',
                            examples: ['Tesla'],
                          }),
                        ),
                        status: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('READY'),
                              Type.Literal('ELEVATED_ERROR_RATE'),
                              Type.Literal('OUTAGE'),
                            ],
                            { description: 'Ready-state of the Vendor', examples: ['READY'] },
                          ),
                        ),
                        vendor: Type.Optional(Paths1me1vendors1VendorDeleteParameters0Schema),
                      },
                      { description: 'Vendor status and metadata' },
                    ),
                    {
                      examples: [
                        [
                          { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
                          { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
                          { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
                        ],
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Successful',
        },
      },
      summary: 'Check Available Vendors',
      tags: ['Service Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
