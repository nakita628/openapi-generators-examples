import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Psd2RegistrationSchema, Psd2RegistrationLogSchema } from '../components'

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

export const psd2RegistrationsHandler = new Hono()
  .get(
    '/psd2-registrations',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    psd2registrations: Type.Array(Psd2RegistrationSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'psd2registrations',
        },
      },
      summary: 'Get details on all psd2 registrations',
      tags: ['Banks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/psd2-registrations/:id_psd2-registration',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Psd2RegistrationSchema)) },
          },
          description: 'Successful GET on Psd2Registration resource',
        },
      },
      summary: 'Get details for a given psd2 registration',
      tags: ['Banks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'id_psd2-registration': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/psd2-registrations/:id_psd2registration/logs',
    describeRoute({
      description:
        'Get logs of psd2 registration. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    psd2registrationlogs: Type.Array(Psd2RegistrationLogSchema),
                    total: Type.Optional(Type.Number({ description: 'total number of results' })),
                  }),
                ),
              ),
            },
          },
          description: 'psd2registrationlogs',
        },
      },
      summary: 'Get psd2 registration logs.',
      tags: ['Banks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id_psd2registration: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          min_date: Type.Optional(Type.String({ format: 'date' })),
          max_date: Type.Optional(Type.String({ format: 'date' })),
          expand: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
