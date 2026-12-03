import { Elysia, t } from 'elysia'
import { _10Model } from './model'

export const _10 = new Elysia()
  .post('/1.0/AdultContentDetection.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.AdultContentDetectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Classifies the Document as adult or noadult',
      description:
        'The Adult Content Detection function classifies the documents as adult or noadult based on their context. It can be used to detect whether a document contains content unsuitable for minors.',
      operationId: 'AdultContentDetection',
    },
  })
  .post('/1.0/CommercialDetection.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.CommercialDetectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Classifies the Document as commercial or nocommercial',
      description:
        'The Commercial Detection function labels the documents as commercial or non-commercial based on their keywords and expressions. It can be used to detect whether a website is commercial or not.',
      operationId: 'CommercialDetection',
    },
  })
  .post('/1.0/DocumentSimilarity.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.DocumentSimilarityBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Metrics'],
      summary: 'Estimates the similarity between 2 Documents',
      description:
        'The Document Similarity function estimates the degree of similarity between two documents. It can be used to detect duplicate webpages or detect plagiarism.',
      operationId: 'DocumentSimilarity',
    },
  })
  .post('/1.0/EducationalDetection.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.EducationalDetectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Classifies the Document as educational or noeducational',
      description:
        'The Educational Detection function classifies the documents as educational or non-educational based on their context. It can be used to detect whether a website is educational or not.',
      operationId: 'EducationalDetection',
    },
  })
  .post('/1.0/GenderDetection.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.GenderDetectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Gender Detection Service',
      description:
        'The Gender Detection function identifies if a particular document is written-by or targets-to a man or a woman based on the context, the words and the idioms found in the text.',
      operationId: 'GenderDetection',
    },
  })
  .post('/1.0/KeywordExtraction.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.KeywordExtractionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Information-Retrieval'],
      summary: 'Extracts the Keywords of the Document',
      description:
        'The Keyword Extraction function enables you to extract from an arbitrary document all the keywords and word-combinations along with their occurrences in the text.',
      operationId: 'KeywordExtraction',
    },
  })
  .post('/1.0/LanguageDetection.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.LanguageDetectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Identifies the Language of the Document',
      description:
        'The Language Detection function identifies the natural language of the given document based on its words and context. This classifier is able to detect 96 different languages.',
      operationId: 'LanguageDetection',
    },
  })
  .post('/1.0/ReadabilityAssessment.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.ReadabilityAssessmentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Evaluates the Readability of the Document',
      description:
        'The Readability Assessment function determines the degree of readability of a document based on its terms and idioms. The texts are classified as basic, intermediate and advanced depending their difficulty.',
      operationId: 'ReadabilityAssessment',
    },
  })
  .post('/1.0/SentimentAnalysis.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.SentimentAnalysisBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Identifies the Sentiment of the Document',
      description:
        'The Sentiment Analysis function classifies documents as positive, negative or neutral (lack of sentiment) depending on whether they express a positive, negative or neutral opinion.',
      operationId: 'SentimentAnalysis',
    },
  })
  .post('/1.0/SpamDetection.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.SpamDetectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Classifies the Document as spam or nospam',
      description:
        'The Spam Detection function labels documents as spam or nospam by taking into account their context. It can be used to filter out spam emails and comments.',
      operationId: 'SpamDetection',
    },
  })
  .post('/1.0/SubjectivityAnalysis.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.SubjectivityAnalysisBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Classifies Document as Subjective or Objective',
      description:
        'The Subjectivity Analysis function categorizes documents as subjective or objective based on their writing style. Texts that express personal opinions are labeled as subjective and the others as objective.',
      operationId: 'SubjectivityAnalysis',
    },
  })
  .post('/1.0/TextExtraction.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.TextExtractionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Information-Retrieval'],
      summary: 'Extracts the clear text from Webpage',
      description:
        'The Text Extraction function enables you to extract the important information from a given webpage. Extracting the clear text of the documents is an important step before any other analysis.',
      operationId: 'TextExtraction',
    },
  })
  .post('/1.0/TopicClassification.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.TopicClassificationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Identifies the Topic of the Document',
      description:
        'The Topic Classification function assigns documents in 12 thematic categories based on their keywords, idioms and jargon. It can be used to identify the topic of the texts.',
      operationId: 'TopicClassification',
    },
  })
  .post('/1.0/TwitterSentimentAnalysis.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: _10Model.TwitterSentimentAnalysisBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Document-Classification'],
      summary: 'Identifies the Sentiment of Twitter Messages',
      description:
        'The Twitter Sentiment Analysis function allows you to perform Sentiment Analysis on Twitter. It classifies the tweets as positive, negative or neutral depending on their context.',
      operationId: 'TwitterSentimentAnalysis',
    },
  })
