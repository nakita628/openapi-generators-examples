import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const aivmModelsHandler = new Hono()
  .get('/aivm_models', (c) => { throw new Error('Not implemented') })
  .post(
    '/aivm_models/install',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
