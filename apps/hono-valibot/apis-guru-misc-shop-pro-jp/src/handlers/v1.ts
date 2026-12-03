import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get('/v1/inline_script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/inline_script_tags.json',
    sValidator(
      'json',
      v.partial(
        v.object({
          inline_script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'thanks_page', 'cart']),
                v.description(
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              script: v.pipe(
                v.string(),
                v.description('インラインスクリプト'),
                v.metadata({ examples: ['console.log("aaaaa")'] }),
              ),
              trigger_event: v.pipe(
                v.literal('object_builded'),
                v.description(
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                ),
                v.metadata({ examples: ['object_builded'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    sValidator(
      'param',
      v.object({
        inlineScriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    sValidator(
      'param',
      v.object({
        inlineScriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          inline_script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'thanks_page', 'cart']),
                v.description(
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              script: v.pipe(
                v.string(),
                v.description('インラインスクリプト'),
                v.metadata({ examples: ['console.log("aaaaa")'] }),
              ),
              trigger_event: v.pipe(
                v.literal('object_builded'),
                v.description(
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                ),
                v.metadata({ examples: ['object_builded'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    sValidator(
      'param',
      v.object({
        inlineScriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/script_tags.json',
    sValidator(
      'json',
      v.partial(
        v.object({
          script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                v.description(
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              src: v.pipe(
                v.string(),
                v.description('スクリプトURL'),
                v.metadata({ examples: ['https://example.com/example.js'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/script_tags/:scriptTagId.json',
    sValidator(
      'param',
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/script_tags/:scriptTagId.json',
    sValidator(
      'param',
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                v.description(
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              src: v.pipe(
                v.string(),
                v.description('スクリプトURL'),
                v.metadata({ examples: ['https://example.com/example.js'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/script_tags/:scriptTagId.json',
    sValidator(
      'param',
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
