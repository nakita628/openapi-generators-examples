import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/address', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'generateAddress' },
  })
  .get('/api/address', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'generateAddress_1' },
  })
  .get('/api/lifestory', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'generateLifeStory_1' },
  })
  .get('/api/lifestory', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'generateLifeStory' },
  })
  .get('/api/person', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'getPerson_1' },
  })
  .get('/api/person', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'getPerson' },
  })
  .get('/api/person/age', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'age_1' },
  })
  .get('/api/person/age', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'age' },
  })
  .get('/api/person/bloodtype', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'bloodtype_1' },
  })
  .get('/api/person/bloodtype', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'bloodtype' },
  })
  .get('/api/person/creditcardnumber', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'creditcardnumber' },
  })
  .get('/api/person/creditcardnumber', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'creditcardnumber_1' },
  })
  .get('/api/person/creditscore', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'creditscore_1' },
  })
  .get('/api/person/creditscore', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'creditscore' },
  })
  .get('/api/person/email', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'email' },
  })
  .get('/api/person/email', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'email_1' },
  })
  .get('/api/person/eyecolor', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'eyecolor_1' },
  })
  .get('/api/person/eyecolor', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'eyecolor' },
  })
  .get('/api/person/gender', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'gender' },
  })
  .get('/api/person/gender', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'gender_1' },
  })
  .get('/api/person/gpa', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'gpa' },
  })
  .get('/api/person/gpa', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'gpa_1' },
  })
  .get('/api/person/haschildren', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'haschildren_1' },
  })
  .get('/api/person/haschildren', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'haschildren' },
  })
  .get('/api/person/hasdegree', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'hasdegree' },
  })
  .get('/api/person/hasdegree', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'hasdegree_1' },
  })
  .get('/api/person/height', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'height' },
  })
  .get('/api/person/height', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'height_1' },
  })
  .get('/api/person/income', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'income' },
  })
  .get('/api/person/income', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'income_1' },
  })
  .get('/api/person/job', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'job' },
  })
  .get('/api/person/job', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'job_1' },
  })
  .get('/api/person/maritalstatus', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'maritalstatus_1' },
  })
  .get('/api/person/maritalstatus', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'maritalstatus' },
  })
  .get('/api/person/name', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'name_1' },
  })
  .get('/api/person/name', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'name' },
  })
  .get('/api/person/politicalleaning', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'politicalLeaning' },
  })
  .get('/api/person/politicalleaning', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'politicalLeaning_1' },
  })
  .get('/api/person/religion', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'religion_1' },
  })
  .get('/api/person/religion', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'religion' },
  })
  .get('/api/person/username', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'username_1' },
  })
  .get('/api/person/username', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'username' },
  })
  .get('/api/person/weight', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'weight' },
  })
  .get('/api/person/weight', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'weight_1' },
  })
  .get('/api/person/:number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCompressedPerson_1Params,
    response: { 200: ApiModel.getCompressedPerson_1Response200 },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'getCompressedPerson_1' },
  })
  .get('/api/person/:number', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCompressedPersonParams,
    response: { 200: ApiModel.getCompressedPersonResponse200 },
    detail: { tags: ['peoplegeneratorapi-application'], operationId: 'getCompressedPerson' },
  })
