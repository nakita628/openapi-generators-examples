import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getInlineScriptTagsResponse200: t.Object({
    inline_script_tags: t.Optional(
      t.Array(
        t.Object(
          {
            account_id: t.Optional(
              t.String({ example: 'PA04511366', description: 'アカウントID' }),
            ),
            display_scope: t.Optional(
              t.UnionEnum(['all', 'thanks_page', 'cart'], {
                example: 'shop',
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                default: undefined,
              }),
            ),
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1342332,
                description: 'インラインスクリプトタグID',
              }),
            ),
            make_date: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1465784944,
                description: '作成日時',
              }),
            ),
            oauth_application_id: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 8102, description: 'アプリID' }),
            ),
            script: t.Optional(
              t.String({ example: 'console.log("aaaaa")', description: 'インラインスクリプト' }),
            ),
            trigger_event: t.Optional(
              t.Literal('object_builded', {
                example: 'object_builded',
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              }),
            ),
            update_date: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1494496809,
                description: '更新日時',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  }),
  createInlineScriptTagBody: t.Object({
    inline_script_tag: t.Optional(
      t.Object({
        display_scope: t.Optional(
          t.UnionEnum(['all', 'thanks_page', 'cart'], {
            example: 'shop',
            description:
              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            default: undefined,
          }),
        ),
        script: t.Optional(
          t.String({ example: 'console.log("aaaaa")', description: 'インラインスクリプト' }),
        ),
        trigger_event: t.Optional(
          t.Literal('object_builded', {
            example: 'object_builded',
            description:
              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
          }),
        ),
      }),
    ),
  }),
  createInlineScriptTagResponse201: t.Object({
    inline_script_tag: t.Optional(
      t.Object(
        {
          account_id: t.Optional(t.String({ example: 'PA04511366', description: 'アカウントID' })),
          display_scope: t.Optional(
            t.UnionEnum(['all', 'thanks_page', 'cart'], {
              example: 'shop',
              description:
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              default: undefined,
            }),
          ),
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1342332,
              description: 'インラインスクリプトタグID',
            }),
          ),
          make_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
          ),
          oauth_application_id: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 8102, description: 'アプリID' }),
          ),
          script: t.Optional(
            t.String({ example: 'console.log("aaaaa")', description: 'インラインスクリプト' }),
          ),
          trigger_event: t.Optional(
            t.Literal('object_builded', {
              example: 'object_builded',
              description:
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
            }),
          ),
          update_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  }),
  getScriptTagsResponse200: t.Object({
    script_tags: t.Optional(
      t.Array(
        t.Object(
          {
            display_scope: t.Optional(
              t.UnionEnum(['all', 'shop', 'thanks_page', 'cart'], {
                example: 'shop',
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                default: undefined,
              }),
            ),
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1342332,
                description: 'スクリプトタグID',
              }),
            ),
            make_date: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1465784944,
                description: '作成日時',
              }),
            ),
            src: t.Optional(
              t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
            ),
            update_date: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1494496809,
                description: '更新日時',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  }),
  createScriptTagBody: t.Object({
    script_tag: t.Optional(
      t.Object({
        display_scope: t.Optional(
          t.UnionEnum(['all', 'shop', 'thanks_page', 'cart'], {
            example: 'shop',
            description:
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            default: undefined,
          }),
        ),
        src: t.Optional(
          t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
        ),
      }),
    ),
  }),
  createScriptTagResponse200: t.Object({
    script_tag: t.Optional(
      t.Object(
        {
          display_scope: t.Optional(
            t.UnionEnum(['all', 'shop', 'thanks_page', 'cart'], {
              example: 'shop',
              description:
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              default: undefined,
            }),
          ),
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1342332,
              description: 'スクリプトタグID',
            }),
          ),
          make_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
          ),
          src: t.Optional(
            t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
          ),
          update_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
