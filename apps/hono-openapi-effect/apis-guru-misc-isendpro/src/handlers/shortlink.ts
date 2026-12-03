import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErreurSchema, ShortlinkRequestSchema, ShortlinkResponseSchema } from '../components'

export const shortlinkHandler = new Hono().post(
  '/shortlink',
  describeRoute({
    description: 'add a shortlink',
    operationId: 'addShortlink',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ShortlinkResponseSchema)),
          },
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErreurSchema)) },
        },
        description: 'Dysfonctionnement',
      },
    },
    summary: 'add a shortlink',
    tags: ['add shortlink'],
  }),
  validator('json', Schema.toStandardSchemaV1(ShortlinkRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
