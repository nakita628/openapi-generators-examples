import { Elysia } from 'elysia'
import {
  API2ControllersWebAPIMeControllerEatingStyleSchema,
  API2ControllersWebAPIMeControllerOptionSchema,
  API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
  API2ModelsAccountingSchema,
  API2ModelsBigOvenUserSchema,
  API2ModelsCountsSchema,
  API2ModelsLocationSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    API2ControllersWebAPIMeControllerEatingStyle:
      API2ControllersWebAPIMeControllerEatingStyleSchema,
    API2ControllersWebAPIMeControllerOption: API2ControllersWebAPIMeControllerOptionSchema,
    API2ControllersWebAPIMeControllerPreferenceOptions:
      API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
    API2ModelsAccounting: API2ModelsAccountingSchema,
    API2ModelsBigOvenUser: API2ModelsBigOvenUserSchema,
    API2ModelsCounts: API2ModelsCountsSchema,
    API2ModelsLocation: API2ModelsLocationSchema,
    API2ModelsPersonal: API2ModelsPersonalSchema,
    API2ModelsPreference: API2ModelsPreferenceSchema,
    API2ModelsProfile: API2ModelsProfileSchema,
  })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'API2ModelsBigOvenUser' },
    detail: { tags: ['Me'], summary: 'Indexes this instance.', operationId: 'Me_Index' },
  })
  .put('/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ModelsBigOvenUser',
    response: { 200: 'API2ModelsBigOvenUser' },
    detail: { tags: ['Me'], summary: 'Puts me.', operationId: 'Me_PutMe' },
  })
  .put('/me/personal', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ModelsPersonal',
    response: { 200: 'API2ModelsBigOvenUser' },
    detail: { tags: ['Me'], summary: 'Puts me personal.', operationId: 'Me_PutMePersonal' },
  })
  .put('/me/preferences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ModelsPreference',
    response: { 200: 'API2ModelsBigOvenUser' },
    detail: { tags: ['Me'], summary: 'Puts me preferences.', operationId: 'Me_PutMePreferences' },
  })
  .get('/me/preferences/options', () => { throw new Error('Not implemented') }, {
    response: { 200: 'API2ControllersWebAPIMeControllerPreferenceOptions' },
    detail: { tags: ['Me'], summary: 'Gets the options.', operationId: 'Me_GetOptions' },
  })
  .put('/me/profile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'API2ModelsProfile',
    response: { 200: 'API2ModelsBigOvenUser' },
    detail: { tags: ['Me'], summary: 'Puts me.', operationId: 'putMeProfile' },
  })
  .get('/me/skinny', () => { throw new Error('Not implemented') }, {
    response: { 200: 'API2ModelsBigOvenUser' },
    detail: { tags: ['Me'], summary: 'Skinnies this instance.', operationId: 'Me_Skinny' },
  })
