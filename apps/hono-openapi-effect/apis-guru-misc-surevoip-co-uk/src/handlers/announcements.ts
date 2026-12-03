import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    announcement: Schema.optionalKey(
                      Schema.Struct({
                        creation_date: Schema.optionalKey(Schema.String),
                        description: Schema.optionalKey(Schema.String),
                        file_internal: Schema.optionalKey(Schema.String),
                        filename: Schema.optionalKey(Schema.String),
                        id: Schema.optionalKey(Schema.String),
                        size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        src_ip_address: Schema.optionalKey(Schema.String),
                        url: Schema.optionalKey(
                          Schema.Struct({
                            download: Schema.optionalKey(Schema.String),
                            href: Schema.optionalKey(Schema.String),
                            title: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({ field: Schema.String, message: Schema.Array(Schema.String) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
