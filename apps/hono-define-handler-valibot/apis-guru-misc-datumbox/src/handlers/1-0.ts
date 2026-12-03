import { Hono } from 'hono'
import {
  post10AdultContentDetectionJsonHandler,
  post10CommercialDetectionJsonHandler,
  post10DocumentSimilarityJsonHandler,
  post10EducationalDetectionJsonHandler,
  post10GenderDetectionJsonHandler,
  post10KeywordExtractionJsonHandler,
  post10LanguageDetectionJsonHandler,
  post10ReadabilityAssessmentJsonHandler,
  post10SentimentAnalysisJsonHandler,
  post10SpamDetectionJsonHandler,
  post10SubjectivityAnalysisJsonHandler,
  post10TextExtractionJsonHandler,
  post10TopicClassificationJsonHandler,
  post10TwitterSentimentAnalysisJsonHandler,
} from '../routes'

export const _10Handler = new Hono()
  .post(
    '/1.0/AdultContentDetection.json',
    post10AdultContentDetectionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/CommercialDetection.json',
    post10CommercialDetectionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/DocumentSimilarity.json',
    post10DocumentSimilarityJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/EducationalDetection.json',
    post10EducationalDetectionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/GenderDetection.json',
    post10GenderDetectionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/KeywordExtraction.json',
    post10KeywordExtractionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/LanguageDetection.json',
    post10LanguageDetectionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/ReadabilityAssessment.json',
    post10ReadabilityAssessmentJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/SentimentAnalysis.json',
    post10SentimentAnalysisJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/SpamDetection.json',
    post10SpamDetectionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/SubjectivityAnalysis.json',
    post10SubjectivityAnalysisJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/TextExtraction.json',
    post10TextExtractionJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/TopicClassification.json',
    post10TopicClassificationJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/1.0/TwitterSentimentAnalysis.json',
    post10TwitterSentimentAnalysisJsonHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
