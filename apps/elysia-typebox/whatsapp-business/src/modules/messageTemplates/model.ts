import { t, type UnwrapSchema } from 'elysia'

export const MessageTemplatesModel = {
  getTemplateByNameDefaultFieldsParams: t.Object({ Version: t.String(), 'WABA-ID': t.String() }),
  getTemplateByNameDefaultFieldsQuery: t.Object({
    name: t.Optional(t.String({ example: '<TEMPLATE_NAME>' })),
  }),
  getTemplateByNameDefaultFieldsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getTemplateByNameDefaultFieldsResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          category: t.Optional(t.String({ example: 'MARKETING' })),
          components: t.Optional(
            t.Array(
              t.Object({
                buttons: t.Optional(
                  t.Array(
                    t.Object({
                      text: t.Optional(t.String({ example: 'Stop promotions' })),
                      type: t.Optional(t.String({ example: 'QUICK_REPLY' })),
                    }),
                    { example: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }] },
                  ),
                ),
                example: t.Optional(
                  t.Object({
                    body_text: t.Optional(
                      t.Array(
                        t.Array(t.String({ example: 'Mark' }), { example: ['Mark', 'FALL25'] }),
                        { example: [['Mark', 'FALL25']] },
                      ),
                    ),
                  }),
                ),
                format: t.Optional(t.String({ example: 'TEXT' })),
                text: t.Optional(t.String({ example: 'Fall Sale' })),
                type: t.Optional(t.String({ example: 'HEADER' })),
              }),
              {
                example: [
                  { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                  {
                    example: { body_text: [['Mark', 'FALL25']] },
                    text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                    type: 'BODY',
                  },
                  {
                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                    type: 'FOOTER',
                  },
                  { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
                ],
              },
            ),
          ),
          id: t.Optional(t.String({ example: '920070352646140' })),
          language: t.Optional(t.String({ example: 'en_US' })),
          name: t.Optional(t.String({ example: '2023_april_promo' })),
          status: t.Optional(t.String({ example: 'REJECTED' })),
        }),
        {
          example: [
            {
              category: 'MARKETING',
              components: [
                { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                {
                  example: { body_text: [['Mark', 'FALL25']] },
                  text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                  type: 'BODY',
                },
                { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
                { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
              ],
              id: '920070352646140',
              language: 'en_US',
              name: '2023_april_promo',
              status: 'REJECTED',
            },
          ],
        },
      ),
    ),
    paging: t.Optional(
      t.Object({
        cursors: t.Optional(
          t.Object({
            after: t.Optional(t.String({ example: 'MjQZD' })),
            before: t.Optional(t.String({ example: 'MAZDZD' })),
          }),
        ),
      }),
    ),
  }),
  createAuthenticationTemplateWOtpCopyCodeButtonParams: t.Object({
    Version: t.String(),
    'WABA-ID': t.String(),
  }),
  createAuthenticationTemplateWOtpCopyCodeButtonHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  createAuthenticationTemplateWOtpCopyCodeButtonBody: t.Object({
    category: t.Optional(t.String({ example: 'MARKETING' })),
    components: t.Optional(
      t.Array(
        t.Object({
          buttons: t.Optional(
            t.Array(
              t.Object({
                flow_action: t.Optional(t.String({ example: 'navigate' })),
                flow_id: t.Optional(t.String({ example: '{{Flow-ID}}' })),
                navigate_screen: t.Optional(t.String({ example: '<SCREEN_ID>' })),
                text: t.Optional(t.String({ example: 'Check out this offer!' })),
                type: t.Optional(t.String({ example: 'FLOW' })),
              }),
              {
                example: [
                  {
                    flow_action: 'navigate',
                    flow_id: '{{Flow-ID}}',
                    navigate_screen: '<SCREEN_ID>',
                    text: 'Check out this offer!',
                    type: 'FLOW',
                  },
                ],
              },
            ),
          ),
          text: t.Optional(t.String({ example: 'Check out this new offer' })),
          type: t.Optional(t.String({ example: 'body' })),
        }),
        {
          example: [
            { text: 'Check out this new offer', type: 'body' },
            {
              buttons: [
                {
                  flow_action: 'navigate',
                  flow_id: '{{Flow-ID}}',
                  navigate_screen: '<SCREEN_ID>',
                  text: 'Check out this offer!',
                  type: 'FLOW',
                },
              ],
              type: 'BUTTONS',
            },
          ],
        },
      ),
    ),
    language: t.Optional(t.String({ example: 'en_US' })),
    name: t.Optional(t.String({ example: '<TEMPLATE_NAME>' })),
  }),
  createAuthenticationTemplateWOtpCopyCodeButtonResponse200: t.Object({
    category: t.Optional(t.String({ example: 'AUTHENTICATION' })),
    id: t.Optional(t.String({ example: '1473688840035974' })),
    status: t.Optional(t.String({ example: 'APPROVED' })),
  }),
  deleteTemplateByNameParams: t.Object({ Version: t.String(), 'WABA-ID': t.String() }),
  deleteTemplateByNameQuery: t.Object({
    name: t.Optional(t.String({ example: '<TEMPLATE_NAME>' })),
    hsm_id: t.Optional(t.String({ example: '<HSM_ID>' })),
  }),
  deleteTemplateByNameHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  deleteTemplateByNameResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
} as const

export type MessageTemplatesModel = {
  [k in keyof typeof MessageTemplatesModel]: UnwrapSchema<(typeof MessageTemplatesModel)[k]>
}
