import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    describeRoute({
      operationId: 'admin.purchaseCollector.push',
      responses: { '200': { description: 'Success' } },
      summary: 'Push to purchase collector',
      tags: ['hidden'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          app_identifiant: Type.String(),
          collector_key: Type.String(),
          invoice: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/vies/:siren',
    describeRoute({
      operationId: 'services.vies.get',
      responses: { '200': { description: 'Success' } },
      summary: 'Get VIES database informations from SIREN',
      tags: ['hidden'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siren: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
