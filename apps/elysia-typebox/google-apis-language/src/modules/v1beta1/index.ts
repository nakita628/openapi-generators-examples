import { Elysia } from 'elysia'
import {
  AnalyzeEntitiesRequestSchema,
  AnalyzeEntitiesResponseSchema,
  AnalyzeSentimentRequestSchema,
  AnalyzeSentimentResponseSchema,
  AnalyzeSyntaxRequestSchema,
  AnalyzeSyntaxResponseSchema,
  AnnotateTextRequestSchema,
  AnnotateTextResponseSchema,
  DependencyEdgeSchema,
  DocumentSchema,
  EntitySchema,
  EntityMentionSchema,
  FeaturesSchema,
  PartOfSpeechSchema,
  SentenceSchema,
  SentimentSchema,
  TextSpanSchema,
  TokenSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AnalyzeEntitiesRequest: AnalyzeEntitiesRequestSchema,
    AnalyzeEntitiesResponse: AnalyzeEntitiesResponseSchema,
    AnalyzeSentimentRequest: AnalyzeSentimentRequestSchema,
    AnalyzeSentimentResponse: AnalyzeSentimentResponseSchema,
    AnalyzeSyntaxRequest: AnalyzeSyntaxRequestSchema,
    AnalyzeSyntaxResponse: AnalyzeSyntaxResponseSchema,
    AnnotateTextRequest: AnnotateTextRequestSchema,
    AnnotateTextResponse: AnnotateTextResponseSchema,
    DependencyEdge: DependencyEdgeSchema,
    Document: DocumentSchema,
    Entity: EntitySchema,
    EntityMention: EntityMentionSchema,
    Features: FeaturesSchema,
    PartOfSpeech: PartOfSpeechSchema,
    Sentence: SentenceSchema,
    Sentiment: SentimentSchema,
    TextSpan: TextSpanSchema,
    Token: TokenSchema,
  })
  .post('/v1beta1/documents:analyzeEntities', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.languageDocumentsAnalyzeEntitiesQuery,
    body: 'AnalyzeEntitiesRequest',
    response: { 200: 'AnalyzeEntitiesResponse' },
    detail: {
      tags: ['documents'],
      description:
        'Finds named entities (currently proper names and common nouns) in the text along with entity types, salience, mentions for each entity, and other properties.',
      operationId: 'language.documents.analyzeEntities',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-language'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-language'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/documents:analyzeSentiment', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.languageDocumentsAnalyzeSentimentQuery,
    body: 'AnalyzeSentimentRequest',
    response: { 200: 'AnalyzeSentimentResponse' },
    detail: {
      tags: ['documents'],
      description: 'Analyzes the sentiment of the provided text.',
      operationId: 'language.documents.analyzeSentiment',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-language'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-language'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/documents:analyzeSyntax', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.languageDocumentsAnalyzeSyntaxQuery,
    body: 'AnalyzeSyntaxRequest',
    response: { 200: 'AnalyzeSyntaxResponse' },
    detail: {
      tags: ['documents'],
      description:
        'Analyzes the syntax of the text and provides sentence boundaries and tokenization along with part of speech tags, dependency trees, and other properties.',
      operationId: 'language.documents.analyzeSyntax',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-language'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-language'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/documents:annotateText', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.languageDocumentsAnnotateTextQuery,
    body: 'AnnotateTextRequest',
    response: { 200: 'AnnotateTextResponse' },
    detail: {
      tags: ['documents'],
      description:
        'A convenience method that provides all the features that analyzeSentiment, analyzeEntities, and analyzeSyntax provide in one call.',
      operationId: 'language.documents.annotateText',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-language'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-language'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
