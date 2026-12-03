import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/settings/api/declarative/value',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/settings/api/declarative/value-sensitive',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/settings/api/declarative/forms',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
