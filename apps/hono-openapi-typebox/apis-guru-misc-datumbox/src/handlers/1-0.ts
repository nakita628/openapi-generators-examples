import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const _10Handler = new Hono()
  .post(
    '/1.0/AdultContentDetection.json',
    describeRoute({
      deprecated: false,
      description:
        'The Adult Content Detection function classifies the documents as adult or noadult based on their context. It can be used to detect whether a document contains content unsuitable for minors.',
      operationId: 'AdultContentDetection',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Classifies the Document as adult or noadult',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/CommercialDetection.json',
    describeRoute({
      deprecated: false,
      description:
        'The Commercial Detection function labels the documents as commercial or non-commercial based on their keywords and expressions. It can be used to detect whether a website is commercial or not.',
      operationId: 'CommercialDetection',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Classifies the Document as commercial or nocommercial',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/DocumentSimilarity.json',
    describeRoute({
      deprecated: false,
      description:
        'The Document Similarity function estimates the degree of similarity between two documents. It can be used to detect duplicate webpages or detect plagiarism.',
      operationId: 'DocumentSimilarity',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Estimates the similarity between 2 Documents',
      tags: ['Metrics'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          copy: Type.Optional(
            Type.String({ description: 'The second text. It should not contain HTML tags.' }),
          ),
          original: Type.Optional(
            Type.String({ description: 'The first text. It should not contain HTML tags.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/EducationalDetection.json',
    describeRoute({
      deprecated: false,
      description:
        'The Educational Detection function classifies the documents as educational or non-educational based on their context. It can be used to detect whether a website is educational or not.',
      operationId: 'EducationalDetection',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Classifies the Document as educational or noeducational',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/GenderDetection.json',
    describeRoute({
      deprecated: false,
      description:
        'The Gender Detection function identifies if a particular document is written-by or targets-to a man or a woman based on the context, the words and the idioms found in the text.',
      operationId: 'GenderDetection',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Gender Detection Service',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/KeywordExtraction.json',
    describeRoute({
      deprecated: false,
      description:
        'The Keyword Extraction function enables you to extract from an arbitrary document all the keywords and word-combinations along with their occurrences in the text.',
      operationId: 'KeywordExtraction',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Extracts the Keywords of the Document',
      tags: ['Information-Retrieval'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          n: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/LanguageDetection.json',
    describeRoute({
      deprecated: false,
      description:
        'The Language Detection function identifies the natural language of the given document based on its words and context. This classifier is able to detect 96 different languages.',
      operationId: 'LanguageDetection',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Identifies the Language of the Document',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/ReadabilityAssessment.json',
    describeRoute({
      deprecated: false,
      description:
        'The Readability Assessment function determines the degree of readability of a document based on its terms and idioms. The texts are classified as basic, intermediate and advanced depending their difficulty.',
      operationId: 'ReadabilityAssessment',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Evaluates the Readability of the Document',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SentimentAnalysis.json',
    describeRoute({
      deprecated: false,
      description:
        'The Sentiment Analysis function classifies documents as positive, negative or neutral (lack of sentiment) depending on whether they express a positive, negative or neutral opinion.',
      operationId: 'SentimentAnalysis',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Identifies the Sentiment of the Document',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SpamDetection.json',
    describeRoute({
      deprecated: false,
      description:
        'The Spam Detection function labels documents as spam or nospam by taking into account their context. It can be used to filter out spam emails and comments.',
      operationId: 'SpamDetection',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Classifies the Document as spam or nospam',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SubjectivityAnalysis.json',
    describeRoute({
      deprecated: false,
      description:
        'The Subjectivity Analysis function categorizes documents as subjective or objective based on their writing style. Texts that express personal opinions are labeled as subjective and the others as objective.',
      operationId: 'SubjectivityAnalysis',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Classifies Document as Subjective or Objective',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TextExtraction.json',
    describeRoute({
      deprecated: false,
      description:
        'The Text Extraction function enables you to extract the important information from a given webpage. Extracting the clear text of the documents is an important step before any other analysis.',
      operationId: 'TextExtraction',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Extracts the clear text from Webpage',
      tags: ['Information-Retrieval'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(Type.String({ description: 'The HTML source of the webpage.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TopicClassification.json',
    describeRoute({
      deprecated: false,
      description:
        'The Topic Classification function assigns documents in 12 thematic categories based on their keywords, idioms and jargon. It can be used to identify the topic of the texts.',
      operationId: 'TopicClassification',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Identifies the Topic of the Document',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TwitterSentimentAnalysis.json',
    describeRoute({
      deprecated: false,
      description:
        'The Twitter Sentiment Analysis function allows you to perform Sentiment Analysis on Twitter. It classifies the tweets as positive, negative or neutral depending on their context.',
      operationId: 'TwitterSentimentAnalysis',
      responses: { '200': { description: 'No response was specified' } },
      summary: 'Identifies the Sentiment of Twitter Messages',
      tags: ['Document-Classification'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ description: 'Your API Key' }),
          text: Type.Optional(
            Type.String({ description: 'The text of the tweet that we evaluate.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
