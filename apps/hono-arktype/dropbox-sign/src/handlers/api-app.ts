import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiAppCreateRequestSchema, ApiAppUpdateRequestSchema } from '../components'

export const apiAppHandler = new Hono()
  .post(
    '/api_app',
    sValidator('json', ApiAppCreateRequestSchema),
    sValidator(
      'form',
      type({
        'callback_url?': type('string').describe(
          'The URL at which the ApiApp should receive event callbacks.',
        ),
        'custom_logo_file?': type('File').describe(
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        ),
        domains: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('1 <= unknown[] <= 10')),
          )
          .describe('The domain names the ApiApp will be associated with.'),
        name: type('string').describe('The name you want to assign to the ApiApp.'),
        'oauth?': type({
          'callback_url?': type('string').describe(
            'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
          ),
          'scopes?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'request_signature' | 'basic_account_info' | 'account_access' | 'signature_request_access' | 'template_access' | 'team_access' | 'api_app_access' | ''",
              ).array(),
            )
            .describe(
              'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
            ),
        }).describe('OAuth related parameters.'),
        'options?': type({
          'can_insert_everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Determines if signers can use "Insert Everywhere" when signing a document.'),
        }).describe('Additional options supported by API App.'),
        'white_labeling_options?': type({
          'header_background_color?': 'string',
          'legal_version?': "'terms1' | 'terms2'",
          'link_color?': 'string',
          'page_background_color?': 'string',
          'primary_button_color?': 'string',
          'primary_button_color_hover?': 'string',
          'primary_button_text_color?': 'string',
          'primary_button_text_color_hover?': 'string',
          'secondary_button_color?': 'string',
          'secondary_button_color_hover?': 'string',
          'secondary_button_text_color?': 'string',
          'secondary_button_text_color_hover?': 'string',
          'text_color1?': 'string',
          'text_color2?': 'string',
          'reset_to_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Resets white labeling options to defaults. Only useful when updating an API App.',
            ),
        }).describe(
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api_app/:client_id', sValidator('param', type({ client_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api_app/:client_id',
    sValidator('param', type({ client_id: 'string' })),
    sValidator('json', ApiAppUpdateRequestSchema),
    sValidator(
      'form',
      type({
        'callback_url?': type('string').describe(
          'The URL at which the API App should receive event callbacks.',
        ),
        'custom_logo_file?': type('File').describe(
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        ),
        'domains?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 10')),
          )
          .describe('The domain names the ApiApp will be associated with.'),
        'name?': type('string').describe('The name you want to assign to the ApiApp.'),
        'oauth?': type({
          'callback_url?': type('string').describe(
            'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
          ),
          'scopes?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'request_signature' | 'basic_account_info' | 'account_access' | 'signature_request_access' | 'template_access' | 'team_access' | 'api_app_access' | ''",
              ).array(),
            )
            .describe(
              'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
            ),
        }).describe('OAuth related parameters.'),
        'options?': type({
          'can_insert_everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Determines if signers can use "Insert Everywhere" when signing a document.'),
        }).describe('Additional options supported by API App.'),
        'white_labeling_options?': type({
          'header_background_color?': 'string',
          'legal_version?': "'terms1' | 'terms2'",
          'link_color?': 'string',
          'page_background_color?': 'string',
          'primary_button_color?': 'string',
          'primary_button_color_hover?': 'string',
          'primary_button_text_color?': 'string',
          'primary_button_text_color_hover?': 'string',
          'secondary_button_color?': 'string',
          'secondary_button_color_hover?': 'string',
          'secondary_button_text_color?': 'string',
          'secondary_button_text_color_hover?': 'string',
          'text_color1?': 'string',
          'text_color2?': 'string',
          'reset_to_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Resets white labeling options to defaults. Only useful when updating an API App.',
            ),
        }).describe(
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api_app/:client_id', sValidator('param', type({ client_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api_app/list',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
