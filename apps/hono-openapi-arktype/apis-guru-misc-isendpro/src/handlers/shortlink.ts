import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErreurSchema, ShortlinkRequestSchema, ShortlinkResponseSchema } from '../components'

export const shortlinkHandler = new Hono().post(
  '/shortlink',
  describeRoute({
    description: 'add a shortlink',
    operationId: 'addShortlink',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ShortlinkResponseSchema) },
          exemple1: {
            examples: {
              response: {
                value: {
                  etat: {
                    etat: {
                      code: 250,
                      message: 'Le lien court a ete genere',
                      shortlink: 'ww.sms.ht/aOHi',
                    },
                  },
                },
              },
            },
          },
        },
        description: 'Reponse OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErreurSchema) } },
        description: 'Dysfonctionnement',
      },
    },
    summary: 'add a shortlink',
    tags: ['add shortlink'],
  }),
  validator('json', ShortlinkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
