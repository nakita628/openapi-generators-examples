import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ElmSchema,
  ErrorInfoSchema,
  LawDataResponseSchema,
  ResponseFormatSchema,
} from '../components'

export const lawDataHandler = new Hono().get(
  '/law_data/:law_id_or_num_or_revision_id',
  describeRoute({
    tags: ['laws-api'],
    summary: '法令本文取得API',
    operationId: 'get-law_data',
    description:
      '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）、法令履歴ID（`law_revision_id`）のいずれかを指定必須として、指定した法令の本文を取得します。<br>\n> * &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）を指定した場合は、現時点で最新のリビジョンの本文を取得します。<br>\n> * &nbsp;&nbsp;法令履歴ID（`law_revision_id`）を指定した場合は、該当するリビジョンの本文を取得します。<br>\n> * &nbsp;&nbsp;上記の指定必須のパラメータがわからない場合は、法令一覧取得APIで法令名（`law_title`）等を指定してパラメータを調べてください。\n\n>&nbsp;&nbsp;<font color="red"><b>注意：</b><br>\n>&nbsp;&nbsp;法令本文のデータサイズが大きい場合、エラーが発生することがあります。<br>\n>&nbsp;&nbsp;エラーが発生した場合は、SwaggerUI以外（Microsoft EdgeやGoogle Chromeといったブラウザで法令APIのURLを直接指定等）で実行してください。</font>\n\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。<br>\n\n> * `attached_files_info`\n>>&nbsp;&nbsp;添付ファイルに関するデータが格納されます。\n\n\n> * `law_info`\n>>&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n\n\n> * `revision_info`\n>>&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>>&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。\n\n> * `law_full_text`\n>>&nbsp;&nbsp;法令の本文情報が格納されます。<br>\n>>&nbsp;&nbsp;要素（`elm`）パラメータを指定することで要素を絞り込んで本文を取得することができます。指定方法はSchemasの<a href="#model-elm">`elm`</a>を参照してください。\n\n\n## 法令本文のレスポンス形式\n> &nbsp;&nbsp;レスポンス形式（`response_format`）を指定することでデータのレスポンス形式をJSON、又はXMLに切り替えることができます。<br>\n> &nbsp;&nbsp;また、法令本文の形式（`law_full_text_format`）を指定することで法令本文（`law_full_text`）のレスポンス形式を切り替えることができます。\n\n> * レスポンス形式（`response_format`）を`json` 、かつ法令本文（`law_full_text`） を`xml`で指定した場合、法令本文（`law_full_text`）はXML形式で返却されます。<br>\n\n> * レスポンス形式（`response_format`）を`xml`、かつ法令本文（`law_full_text`）を`json`で指定した場合、法令本文（`law_full_text`）はJSON形式で返却されます。<br>\n\n>> <font color="red">上記のように`response_format`と`law_full_text`が異なる場合、`law_full_text`の返却値はBase64でエンコードしておりますので、ご利用の際はBase64でデコードしてください。</font>\n\n\n## XMLとJSONの関係性\n\n>> 例）以下のXMLをJSONで表した場合の対応表を以下に記します。<br>\n>> ### XML\n>>> <pre><code>&lt;Sentence Num="1" WritingMode="vertical"&gt;\n&nbsp;&nbsp;この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・\n&lt;/Sentence&gt;\n</pre></code>\n\n>> ### JSON（詳細版）\n>>> <pre><code>{\n&nbsp;&nbsp;"tag": "Sentence",\n&nbsp;&nbsp;"attr": {\n&nbsp;&nbsp;&nbsp;&nbsp;"Num": "1",\n&nbsp;&nbsp;&nbsp;&nbsp;"WritingMode": "vertical"\n&nbsp;&nbsp;},\n&nbsp;&nbsp;"children": [\n&nbsp;&nbsp;&nbsp;&nbsp;"この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・"\n&nbsp;&nbsp;]\n}\n</pre></code>\n\n>> ### JSON（簡易版）\n>>> <pre><code>{\n&nbsp;&nbsp;"Sentence": [  \n&nbsp;&nbsp;&nbsp;&nbsp; "この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・"\n&nbsp;&nbsp;&nbsp;&nbsp;]\n}\n</code></pre>\n\n>>> - インライン要素（Ruby等）はテキストにタグごと埋め込まれます。\n>>> - 属性は`AmendLawNum`、`Extract`、`Paragraph`要素の`Num`のみ、フィールドとして含まれます。\n\n\n>> ### XMLとJSON（詳細版）の対応表\n>>> <table bgcolor="white" border="1">\n  <tr bgcolor="#DDFFFF">\n    <th width="10%">項目名</th>\n    <th width="30%">XML</th>\n    <th width="30%">JSON（詳細版）</th>\n    <th width="30%">JSON（簡易版）</th>\n  </tr>\n  <tr>\n    <td>タグ</td>\n    <td>Sentence</td>\n    <td>"tag": "Sentence"</td>\n    <td>Sentence</td>\n  </tr>\n  <tr>\n    <td>属性</td>\n    <td>Num="1" WritingMode="vertical"</td>\n    <td>"attr": {"Num": "1","WritingMode": "vertical"}</td>\n    <td>なし（一部の属性は、該当タグと同階層に別要素として格納する場合あり）</td>\n    </tr>\n  <tr>\n    <td>子要素</td>\n    <td>この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・</td>\n    <td>"children": ["この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・"]</td>\n    <td>この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・</td>\n  </tr>\n</table>\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LawDataResponseSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_data_json' },
              'Example 2': { $ref: '#/components/examples/example_law_data_json2' },
            },
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(LawDataResponseSchema)),
            examples: { 'Example 2': { $ref: '#/components/examples/example_law_data_xml' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_data_400error_json' },
            },
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_data_400error_xml' },
            },
          },
        },
      },
      '500': {
        description: '500 Internal Server Error サーバ内処理でエラー発生時',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_data_500error_json' },
            },
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_data_500error_xml' },
            },
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ law_id_or_num_or_revision_id: Schema.String })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        law_full_text_format: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(ResponseFormatSchema)),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
        asof: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        elm: Schema.optionalKey(ElmSchema),
        json_format: Schema.optionalKey(Schema.NullOr(Schema.Literals(['full', 'light']))),
        omit_amendment_suppl_provision: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        include_attached_file_content: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        response_format: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.NullOr(ResponseFormatSchema)),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
