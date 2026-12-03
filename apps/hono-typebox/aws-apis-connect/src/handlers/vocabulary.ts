import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema } from '../components'

export const vocabularyHandler = new Hono()
  .post(
    '/vocabulary/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientToken: Type.Optional(
          Type.String({
            maxLength: 500,
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.',
          }),
        ),
        VocabularyName: Type.String({
          pattern: '^[0-9a-zA-Z._-]+',
          minLength: 1,
          maxLength: 140,
          description: 'A unique name of the custom vocabulary.',
        }),
        LanguageCode: Type.Union(
          [
            Type.Literal('ar-AE'),
            Type.Literal('de-CH'),
            Type.Literal('de-DE'),
            Type.Literal('en-AB'),
            Type.Literal('en-AU'),
            Type.Literal('en-GB'),
            Type.Literal('en-IE'),
            Type.Literal('en-IN'),
            Type.Literal('en-US'),
            Type.Literal('en-WL'),
            Type.Literal('es-ES'),
            Type.Literal('es-US'),
            Type.Literal('fr-CA'),
            Type.Literal('fr-FR'),
            Type.Literal('hi-IN'),
            Type.Literal('it-IT'),
            Type.Literal('ja-JP'),
            Type.Literal('ko-KR'),
            Type.Literal('pt-BR'),
            Type.Literal('pt-PT'),
            Type.Literal('zh-CN'),
            Type.Literal('en-NZ'),
            Type.Literal('en-ZA'),
          ],
          {
            description:
              'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          },
        ),
        Content: Type.String({
          minLength: 1,
          maxLength: 60000,
          description:
            'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
        }),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vocabulary/:InstanceId/:VocabularyId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        VocabularyId: Type.String({ minLength: 1, maxLength: 500 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
