import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ondemandHandler = new Hono()
  .get('/ondemand/genres', (c) => { throw new Error('Not implemented') })
  .get(
    '/ondemand/genres/:genre_id',
    tbValidator('param', Type.Object({ genre_id: Type.String({ examples: ['animation'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id/pages',
    tbValidator('param', Type.Object({ genre_id: Type.String({ examples: ['animation'] }) })),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        filter: Type.Optional(Type.Union([Type.Literal('country'), Type.Literal('my_region')])),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('alphabetical'),
            Type.Literal('date'),
            Type.Literal('name'),
            Type.Literal('publish.time'),
            Type.Literal('videos'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/genres/:genre_id/pages/:ondemand_id',
    tbValidator(
      'param',
      Type.Object({
        genre_id: Type.String({ examples: ['animation'] }),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        link: Type.Optional(
          Type.String({
            description: "The custom string to use in this On Demand page's Vimeo URL.",
            examples: ['darbyforever'],
          }),
        ),
        preorder: Type.Optional(
          Type.Object({
            active: Type.Optional(
              Type.Boolean({
                description: 'If set to true, you will enable pre-orders on the On Demand page.',
                examples: ['true'],
              }),
            ),
            publish_time: Type.Optional(
              Type.String({
                description:
                  'The time that the On Demand page will be published. *Required if `preorder.active` is `true`.',
                examples: ['2017-05-16T15:05:43+00:00'],
              }),
            ),
          }),
        ),
        publish: Type.Optional(
          Type.Object({
            active: Type.Optional(
              Type.Boolean({
                description: 'Whether to publish the On Demand page.',
                examples: ['true'],
              }),
            ),
          }),
        ),
        publish_when_ready: Type.Optional(
          Type.Boolean({
            description:
              'Whether to publish the On Demand page automatically after all videos are finished transcoding.',
            examples: ['true'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/backgrounds',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    tbValidator(
      'param',
      Type.Object({
        background_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    tbValidator(
      'param',
      Type.Object({
        background_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id/backgrounds/:background_id',
    tbValidator(
      'param',
      Type.Object({
        background_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        active: Type.Optional(
          Type.Boolean({
            description: 'Whether to make this background the active background.',
            examples: ['true'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/genres',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    tbValidator(
      'param',
      Type.Object({
        genre_id: Type.String({ examples: ['animation'] }),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    tbValidator(
      'param',
      Type.Object({
        genre_id: Type.String({ examples: ['animation'] }),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/genres/:genre_id',
    tbValidator(
      'param',
      Type.Object({
        genre_id: Type.String({ examples: ['animation'] }),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/likes',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        filter: Type.Optional(
          Type.Union([Type.Literal('extra'), Type.Literal('main'), Type.Literal('trailer')]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/pictures',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        poster_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ondemand/pages/:ondemand_id/pictures/:poster_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        poster_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        active: Type.Optional(
          Type.Boolean({
            description: 'Whether to make this picture the active picture.',
            examples: ['true'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Union([
          Type.Literal('batch'),
          Type.Literal('default'),
          Type.Literal('single'),
          Type.Literal('vip'),
        ]),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ondemand/pages/:ondemand_id/promotions',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        access_type: Type.Optional(
          Type.Union([Type.Literal('default'), Type.Literal('vip')], {
            description:
              'The promotion access type, which is a purchase option that isn\'t available on the container. VIP promotions always make the content free of charge. If you use this type, you must further define the promotion with the `download` or `stream_period` fields.\n\nOption descriptions:\n * `default` - Promotions grant discount on the existing purchase options for an On Demand Container.\n * `vip` - Promotions can be used to grant free access to VOD content before it is released, or to offer a purchase option that isn\'t available on the container. "vip" promotions will always make the content free, and must be further defined with the `download` or `stream_period` fields.\n',
          }),
        ),
        code: Type.Optional(
          Type.String({
            description: 'The promotion code. This field is ignored for batch promotions.',
            examples: ['sxsw2018'],
          }),
        ),
        discount_type: Type.Optional(
          Type.Union([Type.Literal('free'), Type.Literal('percent')], {
            description:
              'The type of discount offered by the promo code. When `access_type` is `vip`, the value of this field must be `free`.\n\nOption descriptions:\n * `free` - Reduces the price to zero.\n * `percent` - Reduces the price by an amount defined in the "percent_off" field.\n',
          }),
        ),
        download: Type.Boolean({
          description:
            'Whether the promotion grants download access to VOD content. This is necessary only when not previously defined in the On Demand container or when `access_type` is `vip` or `product_type` is `buy`.',
          examples: ['true'],
        }),
        end_time: Type.Optional(
          Type.String({
            description:
              "The end of the promotion period. If you don't specify a value, the promotion will never expire.",
            examples: ['1526089920'],
          }),
        ),
        label: Type.Optional(
          Type.String({
            description:
              'The description of a batch promotion. This field is ignored for single promotions.',
            examples: ['sxsw'],
          }),
        ),
        percent_off: Type.Optional(
          Type.Number({
            description:
              'The percentage of the discount by using this promo code. This field is applicable only when `discount_type` is `percent`.',
            examples: [50],
          }),
        ),
        product_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('any'),
              Type.Literal('buy'),
              Type.Literal('buy_episode'),
              Type.Literal('rent'),
              Type.Literal('rent_episode'),
              Type.Literal('subscribe'),
            ],
            {
              description:
                'The type of transaction to which the promotion applies. When `access_type` is `default`, the default value is `any`, but the default value is `rent` when `access_type` is `vip`. Also, when `access_type` is `vip`, the only valid product types are `buy` and `rent`.',
            },
          ),
        ),
        start_time: Type.Optional(
          Type.String({
            description:
              "The start of the promotion period. If you don't specify a value, the start time defaults to the time that the promotion was created.",
            examples: ['1526089920'],
          }),
        ),
        stream_period: Type.Union(
          [
            Type.Literal('1_week'),
            Type.Literal('1_year'),
            Type.Literal('24_hour'),
            Type.Literal('30_day'),
            Type.Literal('3_month'),
            Type.Literal('48_hour'),
            Type.Literal('6_month'),
            Type.Literal('72_hour'),
          ],
          {
            description:
              'The amount of time that a user has access to the VOD content upon redeeming a promo code. This field is necessary only when not defined in the On Demand container or when creating promotions when `access_type` is `vip` or `product_type` is `rent`.',
          },
        ),
        total: Type.Number({
          description:
            'The number of promotions to generate when `type` is `batch`, or the number of uses of the promotion when `type` is `single`.',
          examples: [9],
        }),
        type: Type.Union([Type.Literal('batch'), Type.Literal('single')], {
          description:
            'The type of promotion. When `access_type` is `vip`, the value for this field must be `batch`.\n\nOption descriptions:\n * `batch` - Generates many random promo codes with one use each.\n * `single` - Generates one promo code that can be used many times.\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        promotion_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        promotion_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/promotions/:promotion_id/codes',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        promotion_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/regions',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        countries: Type.Array(Type.String(), { description: 'An array of country codes.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/regions',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        countries: Type.Optional(
          Type.Array(Type.String(), { description: 'An array of country codes.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/regions/:country',
    tbValidator(
      'param',
      Type.Object({
        country: Type.String({ examples: ['US'] }),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/regions/:country',
    tbValidator(
      'param',
      Type.Object({
        country: Type.String({ examples: ['US'] }),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/regions/:country',
    tbValidator(
      'param',
      Type.Object({
        country: Type.String({ examples: ['US'] }),
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        filter: Type.Optional(Type.Literal('viewable')),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('date'), Type.Literal('manual')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        season_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/seasons/:season_id/videos',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        season_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Literal('viewable')),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('date'),
            Type.Literal('default'),
            Type.Literal('manual'),
            Type.Literal('name'),
            Type.Literal('purchase_time'),
            Type.Literal('release_date'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/videos',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        filter: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('buy'),
            Type.Literal('expiring_soon'),
            Type.Literal('extra'),
            Type.Literal('main'),
            Type.Literal('main.viewable'),
            Type.Literal('rent'),
            Type.Literal('trailer'),
            Type.Literal('unwatched'),
            Type.Literal('viewable'),
            Type.Literal('watched'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('date'),
            Type.Literal('default'),
            Type.Literal('episode'),
            Type.Literal('manual'),
            Type.Literal('name'),
            Type.Literal('purchase_time'),
            Type.Literal('release_date'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        buy: Type.Optional(
          Type.Object({
            price: Type.Optional(
              Type.Object({
                AUD: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in AUD.',
                    examples: [1.99],
                  }),
                ),
                CAD: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in CAD.',
                    examples: [1.99],
                  }),
                ),
                CHF: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in CHF.',
                    examples: [1.99],
                  }),
                ),
                DKK: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in DKK.',
                    examples: [1.99],
                  }),
                ),
                EUR: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in EUR.',
                    examples: [1.99],
                  }),
                ),
                GBP: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in GBP.',
                    examples: [1.99],
                  }),
                ),
                JPY: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in JPY.',
                    examples: [1.99],
                  }),
                ),
                KRW: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in KRW.',
                    examples: [1.99],
                  }),
                ),
                NOK: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in NOK.',
                    examples: [1.99],
                  }),
                ),
                PLN: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in PLN.',
                    examples: [1.99],
                  }),
                ),
                SEK: Type.Optional(
                  Type.Number({
                    description: 'The purchase price of this video in SEK.',
                    examples: [1.99],
                  }),
                ),
                USD: Type.Optional(
                  Type.Number({
                    description:
                      'The purchase price of this video in USD. *Required if `buy.active` is true.',
                    examples: [1.99],
                  }),
                ),
              }),
            ),
          }),
        ),
        position: Type.Optional(
          Type.Number({
            description: 'The position of this video in the On Demand collection.',
            examples: [10],
          }),
        ),
        release_year: Type.Optional(
          Type.Number({ description: 'The video release year.', examples: [2018] }),
        ),
        rent: Type.Optional(
          Type.Object({
            price: Type.Optional(
              Type.Object({
                AUD: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in AUD.',
                    examples: [0.99],
                  }),
                ),
                CAD: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in CAD.',
                    examples: [0.99],
                  }),
                ),
                CHF: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in CHF.',
                    examples: [0.99],
                  }),
                ),
                DKK: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in DKK.',
                    examples: [0.99],
                  }),
                ),
                EUR: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in EUR.',
                    examples: [0.99],
                  }),
                ),
                GBP: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in GBP.',
                    examples: [0.99],
                  }),
                ),
                JPY: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in JPY.',
                    examples: [0.99],
                  }),
                ),
                KRW: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in KRW.',
                    examples: [0.99],
                  }),
                ),
                NOK: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in NOK.',
                    examples: [0.99],
                  }),
                ),
                PLN: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in PLN.',
                    examples: [0.99],
                  }),
                ),
                SEK: Type.Optional(
                  Type.Number({
                    description: 'The rental price of this video in SEK.',
                    examples: [0.99],
                  }),
                ),
                USD: Type.Optional(
                  Type.Number({
                    description:
                      'The rental price of this video in USD. *Required if `rent.active` is true.',
                    examples: [0.99],
                  }),
                ),
              }),
            ),
          }),
        ),
        type: Type.Union([Type.Literal('extra'), Type.Literal('main'), Type.Literal('trailer')], {
          description: 'The type of video that you are adding to the On Demand page.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ondemand/pages/:ondemand_id/videos/:video_id',
    tbValidator(
      'param',
      Type.Object({
        ondemand_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        video_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ondemand/regions', (c) => { throw new Error('Not implemented') })
  .get(
    '/ondemand/regions/:country',
    tbValidator('param', Type.Object({ country: Type.String({ examples: ['US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
