import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get('/v1/inline_script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/inline_script_tags.json',
    tbValidator(
      'json',
      Type.Object({
        inline_script_tag: Type.Optional(
          Type.Object({
            display_scope: Type.Optional(
              Type.Union([Type.Literal('all'), Type.Literal('thanks_page'), Type.Literal('cart')], {
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              }),
            ),
            script: Type.Optional(
              Type.String({
                description: 'インラインスクリプト',
                examples: ['console.log("aaaaa")'],
              }),
            ),
            trigger_event: Type.Optional(
              Type.Literal('object_builded', {
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    tbValidator(
      'param',
      Type.Object({
        inlineScriptTagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    tbValidator(
      'param',
      Type.Object({
        inlineScriptTagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inline_script_tag: Type.Optional(
          Type.Object({
            display_scope: Type.Optional(
              Type.Union([Type.Literal('all'), Type.Literal('thanks_page'), Type.Literal('cart')], {
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              }),
            ),
            script: Type.Optional(
              Type.String({
                description: 'インラインスクリプト',
                examples: ['console.log("aaaaa")'],
              }),
            ),
            trigger_event: Type.Optional(
              Type.Literal('object_builded', {
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    tbValidator(
      'param',
      Type.Object({
        inlineScriptTagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/script_tags.json',
    tbValidator(
      'json',
      Type.Object({
        script_tag: Type.Optional(
          Type.Object({
            display_scope: Type.Optional(
              Type.Union(
                [
                  Type.Literal('all'),
                  Type.Literal('shop'),
                  Type.Literal('thanks_page'),
                  Type.Literal('cart'),
                ],
                {
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  examples: ['shop'],
                },
              ),
            ),
            src: Type.Optional(
              Type.String({
                description: 'スクリプトURL',
                examples: ['https://example.com/example.js'],
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/script_tags/:scriptTagId.json',
    tbValidator(
      'param',
      Type.Object({
        scriptTagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/script_tags/:scriptTagId.json',
    tbValidator(
      'param',
      Type.Object({
        scriptTagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        script_tag: Type.Optional(
          Type.Object({
            display_scope: Type.Optional(
              Type.Union(
                [
                  Type.Literal('all'),
                  Type.Literal('shop'),
                  Type.Literal('thanks_page'),
                  Type.Literal('cart'),
                ],
                {
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  examples: ['shop'],
                },
              ),
            ),
            src: Type.Optional(
              Type.String({
                description: 'スクリプトURL',
                examples: ['https://example.com/example.js'],
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/script_tags/:scriptTagId.json',
    tbValidator(
      'param',
      Type.Object({
        scriptTagId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
