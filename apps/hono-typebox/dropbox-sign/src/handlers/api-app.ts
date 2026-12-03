import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApiAppCreateRequestSchema, ApiAppUpdateRequestSchema, SubOAuthSchema } from '../components'

export const apiAppHandler = new Hono()
  .post(
    '/api_app',
    tbValidator('json', ApiAppCreateRequestSchema),
    tbValidator(
      'form',
      Type.Object({
        callback_url: Type.Optional(
          Type.String({
            description: 'The URL at which the ApiApp should receive event callbacks.',
          }),
        ),
        custom_logo_file: Type.Optional(
          Type.String({
            description:
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
          }),
        ),
        domains: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 10,
          description: 'The domain names the ApiApp will be associated with.',
        }),
        name: Type.String({ description: 'The name you want to assign to the ApiApp.' }),
        oauth: Type.Optional(SubOAuthSchema),
        options: Type.Optional(
          Type.Object(
            {
              can_insert_everywhere: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    default: 'false',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
            },
            { description: 'Additional options supported by API App.' },
          ),
        ),
        white_labeling_options: Type.Optional(
          Type.Object(
            {
              header_background_color: Type.Optional(Type.String({ default: '#1a1a1a' })),
              legal_version: Type.Optional(
                Type.Union([Type.Literal('terms1'), Type.Literal('terms2')], { default: 'terms1' }),
              ),
              link_color: Type.Optional(Type.String({ default: '#0061FE' })),
              page_background_color: Type.Optional(Type.String({ default: '#f7f8f9' })),
              primary_button_color: Type.Optional(Type.String({ default: '#0061FE' })),
              primary_button_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
              primary_button_text_color: Type.Optional(Type.String({ default: '#ffffff' })),
              primary_button_text_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
              secondary_button_color: Type.Optional(Type.String({ default: '#ffffff' })),
              secondary_button_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
              secondary_button_text_color: Type.Optional(Type.String({ default: '#0061FE' })),
              secondary_button_text_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
              text_color1: Type.Optional(Type.String({ default: '#808080' })),
              text_color2: Type.Optional(Type.String({ default: '#ffffff' })),
              reset_to_default: Type.Optional(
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
            {
              description:
                "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_app/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_app/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    tbValidator('json', ApiAppUpdateRequestSchema),
    tbValidator(
      'form',
      Type.Object({
        callback_url: Type.Optional(
          Type.String({
            description: 'The URL at which the API App should receive event callbacks.',
          }),
        ),
        custom_logo_file: Type.Optional(
          Type.String({
            description:
              'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
          }),
        ),
        domains: Type.Optional(
          Type.Array(Type.String(), {
            maxItems: 10,
            description: 'The domain names the ApiApp will be associated with.',
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'The name you want to assign to the ApiApp.' }),
        ),
        oauth: Type.Optional(SubOAuthSchema),
        options: Type.Optional(
          Type.Object(
            {
              can_insert_everywhere: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    default: 'false',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
            },
            { description: 'Additional options supported by API App.' },
          ),
        ),
        white_labeling_options: Type.Optional(
          Type.Object(
            {
              header_background_color: Type.Optional(Type.String({ default: '#1a1a1a' })),
              legal_version: Type.Optional(
                Type.Union([Type.Literal('terms1'), Type.Literal('terms2')], { default: 'terms1' }),
              ),
              link_color: Type.Optional(Type.String({ default: '#0061FE' })),
              page_background_color: Type.Optional(Type.String({ default: '#f7f8f9' })),
              primary_button_color: Type.Optional(Type.String({ default: '#0061FE' })),
              primary_button_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
              primary_button_text_color: Type.Optional(Type.String({ default: '#ffffff' })),
              primary_button_text_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
              secondary_button_color: Type.Optional(Type.String({ default: '#ffffff' })),
              secondary_button_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
              secondary_button_text_color: Type.Optional(Type.String({ default: '#0061FE' })),
              secondary_button_text_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
              text_color1: Type.Optional(Type.String({ default: '#808080' })),
              text_color2: Type.Optional(Type.String({ default: '#ffffff' })),
              reset_to_default: Type.Optional(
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
            {
              description:
                "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_app/:client_id',
    tbValidator('param', Type.Object({ client_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_app/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
