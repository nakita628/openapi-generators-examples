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

export const announcementsHandler = new Hono()
  .get(
    '/announcements',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
            },
            'text/xml': {
              schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
            },
          },
          description: 'Return Status OK and/or resource list',
        },
      },
      summary: 'List global announcements',
      tags: ['announcements'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/announcements',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    announcement: Type.Optional(
                      Type.Object({
                        creation_date: Type.Optional(Type.String()),
                        description: Type.Optional(Type.String()),
                        file_internal: Type.Optional(Type.String()),
                        filename: Type.Optional(Type.String()),
                        id: Type.Optional(Type.String()),
                        size: Type.Optional(Type.Integer()),
                        src_ip_address: Type.Optional(Type.String()),
                        url: Type.Optional(
                          Type.Object({
                            download: Type.Optional(Type.String()),
                            href: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'File created on filesystem.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({ field: Type.String(), message: Type.Array(Type.String()) }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad data',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
            },
          },
          description:
            'Sorry, you have reached your max quota of 10 announcement files. Please delete some.',
        },
        '500': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Problem saving file',
        },
      },
      summary: 'Add a new announcement audio file',
      tags: ['announcements'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          file: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
