import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const SharedUserSchema = Type.Object(
  { '': Type.Optional(Type.String()), username: Type.Optional(Type.String()) },
  { ref: 'shared-user' },
)

export type SharedUser = Static<typeof SharedUserSchema>

export const StandarderrorSchema = Type.Any({ ref: 'standarderror' })

export type Standarderror = Static<typeof StandarderrorSchema>

export const AuthorizationSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const TraitStandardErrors400Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) } },
  description: '',
}
export const TraitStandardErrors401Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) } },
  description: '',
}
export const TraitStandardErrors404Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) } },
  description: '',
}
export const TraitStandardErrors500Response = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(StandarderrorSchema)) } },
  description: '',
}
