import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get('/v1/inline_script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/inline_script_tags.json',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              script: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'インラインスクリプト',
                  jsonSchemaExamples: ['console.log("aaaaa")'],
                }),
              ),
              trigger_event: Schema.optionalKey(
                Schema.Literal('object_builded').annotate({
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  jsonSchemaExamples: ['object_builded'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              script: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'インラインスクリプト',
                  jsonSchemaExamples: ['console.log("aaaaa")'],
                }),
              ),
              trigger_event: Schema.optionalKey(
                Schema.Literal('object_builded').annotate({
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  jsonSchemaExamples: ['object_builded'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/script_tags.json',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/script_tags/:scriptTagId.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
