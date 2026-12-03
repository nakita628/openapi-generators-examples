import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const trackingFieldsHandler = new Hono()
  .get('/tracking_fields', (c) => { throw new Error('Not implemented') })
  .post(
    '/tracking_fields',
    tbValidator(
      'json',
      Type.Object(
        {
          field: Type.Optional(Type.String({ description: 'Label/ Name for the tracking field.' })),
          recommended_values: Type.Optional(
            Type.Array(Type.String(), { description: 'Array of recommended values' }),
          ),
          required: Type.Optional(Type.Boolean({ description: 'Tracking Field Required' })),
          visible: Type.Optional(Type.Boolean({ description: 'Tracking Field Visible' })),
        },
        { description: 'Tracking Field' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          field: Type.Optional(Type.String({ description: 'Label/ Name for the tracking field.' })),
          recommended_values: Type.Optional(
            Type.Array(Type.String(), { description: 'Array of recommended values' }),
          ),
          required: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          visible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        },
        { description: 'Tracking Field' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_fields/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracking_fields/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_fields/:fieldId',
    tbValidator('param', Type.Object({ fieldId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          field: Type.Optional(Type.String({ description: 'Label/ Name for the tracking field.' })),
          recommended_values: Type.Optional(
            Type.Array(Type.String(), { description: 'Array of recommended values' }),
          ),
          required: Type.Optional(Type.Boolean({ description: 'Tracking Field Required' })),
          visible: Type.Optional(Type.Boolean({ description: 'Tracking Field Visible' })),
        },
        { description: 'Tracking Field' },
      ),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          field: Type.Optional(Type.String({ description: 'Label/ Name for the tracking field.' })),
          recommended_values: Type.Optional(
            Type.Array(Type.String(), { description: 'Array of recommended values' }),
          ),
          required: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          visible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        },
        { description: 'Tracking Field' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
