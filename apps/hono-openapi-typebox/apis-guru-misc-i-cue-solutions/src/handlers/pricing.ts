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

export const pricingHandler = new Hono()
  .post(
    '/pricing/bundle-pricing',
    describeRoute({
      description: 'Bundle pricing',
      responses: { '200': { description: 'Success' } },
      summary: 'Bundle pricing',
      tags: ['Pricing'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/competitive-pricing',
    describeRoute({
      description: '',
      responses: { '200': { description: 'Success' } },
      summary: '',
      tags: ['Pricing'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/cost-plus-pricing',
    describeRoute({
      description: '',
      responses: { '200': { description: 'Success' } },
      summary: '',
      tags: ['Pricing'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/decoy-pricing',
    describeRoute({
      description: '',
      responses: { '200': { description: 'Success' } },
      summary: '',
      tags: ['Pricing'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/odd-pricing',
    describeRoute({
      description: '',
      responses: { '200': { description: 'Success' } },
      summary: '',
      tags: ['Pricing'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/penetration-pricing',
    describeRoute({
      description: '',
      responses: { '200': { description: 'Success' } },
      summary: '',
      tags: ['Pricing'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/price-elasticity-of-demand',
    describeRoute({
      description: '',
      responses: { '200': { description: 'Success' } },
      summary: '',
      tags: ['Pricing'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
