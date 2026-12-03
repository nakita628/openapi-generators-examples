import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const campagneHandler = new Hono().get(
  '/campagne',
  tbValidator(
    'query',
    Type.Object({
      keyid: Type.String(),
      rapportCampagne: Type.Literal('1'),
      date_deb: Type.String(),
      date_fin: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
