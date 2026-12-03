import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type({ '[string]': AivmInfoSchema })) },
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'form',
      type({
        'file?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('File'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('AIVMX ファイル (`.aivmx`)'),
        'url?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('AIVMX ファイルの URL'),
      }),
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
          content: { 'application/json': { schema: resolver(AivmInfoSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        aivm_model_uuid: type('string').describe('AIVM マニフェスト記載の音声合成モデルの UUID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
