import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .delete(
    '/me/vendors/:vendor',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vendor: Schema.Literals([
            'TESLA',
            'BMW',
            'AUDI',
            'VOLKSWAGEN',
            'HYUNDAI',
            'PEUGEOT',
            'NISSAN',
          ]).annotate({ description: 'Vendor ID', jsonSchemaExamples: ['TESLA'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
