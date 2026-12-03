import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PartialProfileResponse, ProfileResponse } from '../components'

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

export const profileHandler = new Hono()
  .get(
    '/profile',
    describeRoute({
      description: 'Returns status of member',
      responses: { '200': PartialProfileResponse },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Contract: Type.Optional(Type.String({ examples: ['member'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile',
    describeRoute({
      description: 'create infos of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Birth: Type.Optional(
            Type.Object({
              City: Type.Optional(Type.String({ examples: ['Créteil'] })),
              Country: Type.Optional(Type.String({ examples: ['FR'] })),
              Date: Type.Optional(Type.String({ examples: ['19800101'] })),
              ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
            }),
          ),
          BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
          Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
          FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
          IDFile: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['PIHFPAH20FBIA='] })),
              Name: Type.Optional(Type.String({ examples: ['id.png'] })),
            }),
          ),
          Name: Type.Optional(Type.String({ examples: ['Durand'] })),
          Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Birth: Type.Optional(
            Type.Object({
              City: Type.Optional(Type.String({ examples: ['Créteil'] })),
              Country: Type.Optional(Type.String({ examples: ['France'] })),
              Date: Type.Optional(Type.String({ examples: ['19800101'] })),
              ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
            }),
          ),
          BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
          Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
          FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
          IDFile: Type.Optional(Type.String()),
          Name: Type.Optional(Type.String({ examples: ['Durand'] })),
          Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile',
    describeRoute({
      description: 'modify infos of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Birth: Type.Optional(
            Type.Object({
              City: Type.Optional(Type.String({ examples: ['Créteil'] })),
              Country: Type.Optional(Type.String({ examples: ['FR'] })),
              Date: Type.Optional(Type.String({ examples: ['19800101'] })),
              ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
            }),
          ),
          BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
          Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
          FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
          IDFile: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['PIHFPAH20FBIA='] })),
              Name: Type.Optional(Type.String({ examples: ['id.png'] })),
            }),
          ),
          Name: Type.Optional(Type.String({ examples: ['Durand'] })),
          Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Birth: Type.Optional(
            Type.Object({
              City: Type.Optional(Type.String({ examples: ['Créteil'] })),
              Country: Type.Optional(Type.String({ examples: ['France'] })),
              Date: Type.Optional(Type.String({ examples: ['19800101'] })),
              ZipCode: Type.Optional(Type.String({ examples: ['94000'] })),
            }),
          ),
          BirthName: Type.Optional(Type.String({ examples: ['Dupond'] })),
          Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
          FirstName: Type.Optional(Type.String({ examples: ['Paule'] })),
          IDFile: Type.Optional(Type.String()),
          Name: Type.Optional(Type.String({ examples: ['Durand'] })),
          Sex: Type.Optional(Type.Union([Type.Literal('male'), Type.Literal('female')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/email',
    describeRoute({
      description: 'modify email of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })) }),
          Type.Object({
            Email: Type.Optional(Type.String({ examples: ['paule@durand.fr'] })),
            EmailCode: Type.Optional(Type.String({ examples: ['1256'] })),
            SMSCode: Type.Optional(Type.String({ examples: ['FAHF'] })),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/profile/id-file',
    describeRoute({
      description: 'Returns status of member',
      responses: { '200': ProfileResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Contract: Type.Optional(Type.String({ examples: ['member'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/mobile',
    describeRoute({
      description: 'modify mobile of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ Mobile: Type.Optional(Type.String({ examples: [33606060606] })) }),
          Type.Object({
            Mobile: Type.Optional(Type.String({ examples: [33606060606] })),
            Password: Type.Optional(Type.String({ examples: ['azerty'] })),
            SMSCode: Type.Optional(Type.String({ examples: ['FAHF'] })),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
