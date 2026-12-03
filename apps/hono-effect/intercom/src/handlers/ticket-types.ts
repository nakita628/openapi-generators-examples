import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateTicketTypeAttributeRequestSchema,
  CreateTicketTypeRequestSchema,
  IntercomVersionSchema,
  UpdateTicketTypeAttributeRequestSchema,
  UpdateTicketTypeRequestSchema,
} from '../components'

export const ticketTypesHandler = new Hono()
  .post(
    '/ticket_types/:ticket_type_id/attributes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_type_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTicketTypeAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id/attributes/:attribute_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ticket_type_id: Schema.String, attribute_id: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTicketTypeAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ticket_types',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTicketTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ticket_types/:ticket_type_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_type_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ticket_types/:ticket_type_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_type_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTicketTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
