import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    announcement: v.partial(
                      v.object({
                        creation_date: v.string(),
                        description: v.string(),
                        file_internal: v.string(),
                        filename: v.string(),
                        id: v.string(),
                        size: v.pipe(v.number(), v.integer()),
                        src_ip_address: v.string(),
                        url: v.partial(
                          v.object({ download: v.string(), href: v.string(), title: v.string() }),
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
                v.object({
                  errors: v.array(v.object({ field: v.string(), message: v.array(v.string()) })),
                }),
              ),
            },
          },
          description: 'Bad data',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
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
    validator('form', v.partial(v.object({ description: v.string(), file: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
