import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AccountUpdateRequestSchema,
  AddPaymentMethodRequestSchema,
  ChangePasswordRequestSchema,
  ChangePinRequestSchema,
  DeviceAuthorizationCodeSchema,
  DeviceRegistrationRequestSchema,
  ProfileCreationRequestSchema,
  ProfileUpdateRequestSchema,
  PurchaseRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/methods',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/billing/methods',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AddPaymentMethodRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/methods/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/billing/methods/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/billing/purchases',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/billing/purchases',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', PurchaseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/billing/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        planId: Type.Optional(Type.String()),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/billing/subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/devices',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/devices',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/devices/authorization',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeviceAuthorizationCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/devices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/devices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/devices/:id/name',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/entitlements',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/items/:id/videos',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delivery: Type.Array(
          Type.Union([
            Type.Literal('stream'),
            Type.Literal('progressive'),
            Type.Literal('download'),
          ]),
        ),
        resolution: Type.Union([
          Type.Literal('HD-4K'),
          Type.Literal('HD-1080'),
          Type.Literal('HD-720'),
          Type.Literal('SD'),
          Type.Literal('External'),
        ]),
        formats: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('mp4'),
              Type.Literal('mpd'),
              Type.Literal('hls'),
              Type.Literal('external'),
            ]),
          ),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/items/:id/videos-guarded',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delivery: Type.Array(
          Type.Union([
            Type.Literal('stream'),
            Type.Literal('progressive'),
            Type.Literal('download'),
          ]),
        ),
        resolution: Type.Union([
          Type.Literal('HD-4K'),
          Type.Literal('HD-1080'),
          Type.Literal('HD-720'),
          Type.Literal('SD'),
          Type.Literal('External'),
        ]),
        formats: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('mp4'),
              Type.Literal('mpd'),
              Type.Literal('hls'),
              Type.Literal('external'),
            ]),
          ),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/nonce',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/password',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChangePasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/pin',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ChangePinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/bookmarks',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/bookmarks/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        item_type: Type.Optional(
          Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('program'),
            Type.Literal('link'),
            Type.Literal('trailer'),
            Type.Literal('channel'),
            Type.Literal('customAsset'),
          ]),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/bookmarks/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/profile/bookmarks/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/profile/bookmarks/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/continue-watching/list',
    tbValidator(
      'query',
      Type.Object({
        show_item_type: Type.Optional(
          Type.Union([Type.Literal('episode'), Type.Literal('season'), Type.Literal('show')], {
            default: 'episode',
          }),
        ),
        include: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('episode'), Type.Literal('season'), Type.Literal('show')]),
            { default: [] },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_rating: Type.Optional(Type.String()),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/items/:itemId/next',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        max_rating: Type.Optional(Type.String()),
        expand: Type.Optional(Type.Union([Type.Literal('parent'), Type.Literal('ancestors')])),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/ratings',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/ratings/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        order_by: Type.Optional(
          Type.Union([Type.Literal('date-added'), Type.Literal('date-modified')], {
            default: 'date-added',
          }),
        ),
        item_type: Type.Optional(
          Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('program'),
            Type.Literal('link'),
            Type.Literal('trailer'),
            Type.Literal('channel'),
            Type.Literal('customAsset'),
          ]),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/ratings/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/profile/ratings/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rating: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 10,
            () => 'must be <= 10',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/watched',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/profile/watched',
    tbValidator(
      'query',
      Type.Object({
        item_ids: Type.Optional(
          Type.Array(Type.String({ minLength: 1, description: 'itemId to delete' }), {
            minItems: 1,
          }),
        ),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/watched/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '12' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        completed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
        ),
        order_by: Type.Optional(
          Type.Union([Type.Literal('date-added'), Type.Literal('date-modified')], {
            default: 'date-added',
          }),
        ),
        item_type: Type.Optional(
          Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('program'),
            Type.Literal('link'),
            Type.Literal('trailer'),
            Type.Literal('channel'),
            Type.Literal('customAsset'),
          ]),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profile/watched/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/profile/watched/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        position: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/profiles',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ProfileCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account/profiles/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/request-email-verification',
    tbValidator(
      'query',
      Type.Object({
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
