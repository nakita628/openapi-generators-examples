import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AivmInfoSchema, HTTPValidationErrorSchema } from '../components'

export const aivmModelsHandler = new Hono()
  .get(
    '/aivm_models',
    describeRoute({
      tags: ['音声合成モデル管理'],
      summary: 'インストール済みのすべての音声合成モデルの情報を取得する',
      description: 'インストール済みのすべての音声合成モデルの情報を返します。',
      operationId: 'get_installed_aivm_infos',
      responses: {
        '200': {
          description: 'インストール済みのすべての音声合成モデルの情報',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, AivmInfoSchema)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/install',
    describeRoute({
      tags: ['音声合成モデル管理'],
      summary: '音声合成モデルをインストールする',
      description:
        '音声合成モデルをインストールします。<br>\nファイルからインストールする場合は `file` を指定してください。<br>\nURL からインストールする場合は `url` を指定してください。',
      operationId: 'install_model',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.Union([
              Schema.instanceOf(File),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'AIVMX ファイル (`.aivmx`)' }),
          ),
          url: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'AIVMX ファイルの URL' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aivm_models/:aivm_model_uuid',
    describeRoute({
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルの情報を取得する',
      description: '指定された音声合成モデルの情報を取得します。',
      operationId: 'get_aivm_info',
      responses: {
        '200': {
          description: '指定された音声合成モデルの情報',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AivmInfoSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/load',
    describeRoute({
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをロードする',
      description:
        '指定された音声合成モデルをロードします。すでにロード済みの場合は何も行われません。<br>\n実行しなくても他の API は利用できますが、音声合成の初回実行時に時間がかかることがあります。',
      operationId: 'load_model',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/unload',
    describeRoute({
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをアンロードする',
      description: '指定された音声合成モデルをアンロードします。',
      operationId: 'unload_model',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aivm_models/:aivm_model_uuid/update',
    describeRoute({
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルを更新する',
      description:
        'AivisHub から指定された音声合成モデルの一番新しいバージョンをダウンロードし、\nインストール済みの音声合成モデルへ上書き更新します。',
      operationId: 'update_model',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aivm_models/:aivm_model_uuid/uninstall',
    describeRoute({
      tags: ['音声合成モデル管理'],
      summary: '指定された音声合成モデルをアンインストールする',
      description: '指定された音声合成モデルをアンインストールします。',
      operationId: 'uninstall_model',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aivm_model_uuid: Schema.String.annotate({
            description: 'AIVM マニフェスト記載の音声合成モデルの UUID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
