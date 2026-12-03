import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  announcement: z
                    .object({
                      creation_date: z.string().exactOptional(),
                      description: z.string().exactOptional(),
                      file_internal: z.string().exactOptional(),
                      filename: z.string().exactOptional(),
                      id: z.string().exactOptional(),
                      size: z.int().exactOptional(),
                      src_ip_address: z.string().exactOptional(),
                      url: z
                        .object({
                          download: z.string().exactOptional(),
                          href: z.string().exactOptional(),
                          title: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'File created on filesystem.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(z.object({ field: z.string(), message: z.array(z.string()) })),
                }),
              ),
            },
          },
          description: 'Bad data',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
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
      z.object({ description: z.string().exactOptional(), file: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
