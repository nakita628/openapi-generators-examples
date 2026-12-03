import { Elysia } from 'elysia'
import {
  AuditRefsSchema,
  BucketSchema,
  CategoriesSchema,
  CategoryGroupV5Schema,
  ConfigSettingsSchema,
  EnvironmentSchema,
  I18nSchema,
  LhrEntitySchema,
  LighthouseAuditResultV5Schema,
  LighthouseCategoryV5Schema,
  LighthouseResultV5Schema,
  PagespeedApiLoadingExperienceV5Schema,
  PagespeedApiPagespeedResponseV5Schema,
  PagespeedVersionSchema,
  RendererFormattedStringsSchema,
  RuntimeErrorSchema,
  StackPackSchema,
  TimingSchema,
  UserPageLoadMetricV5Schema,
} from '../../components/schemas'
import { PagespeedonlineModel } from './model'

export const pagespeedonline = new Elysia()
  .model({
    AuditRefs: AuditRefsSchema,
    Bucket: BucketSchema,
    Categories: CategoriesSchema,
    CategoryGroupV5: CategoryGroupV5Schema,
    ConfigSettings: ConfigSettingsSchema,
    Environment: EnvironmentSchema,
    I18n: I18nSchema,
    LhrEntity: LhrEntitySchema,
    LighthouseAuditResultV5: LighthouseAuditResultV5Schema,
    LighthouseCategoryV5: LighthouseCategoryV5Schema,
    LighthouseResultV5: LighthouseResultV5Schema,
    PagespeedApiLoadingExperienceV5: PagespeedApiLoadingExperienceV5Schema,
    PagespeedApiPagespeedResponseV5: PagespeedApiPagespeedResponseV5Schema,
    PagespeedVersion: PagespeedVersionSchema,
    RendererFormattedStrings: RendererFormattedStringsSchema,
    RuntimeError: RuntimeErrorSchema,
    StackPack: StackPackSchema,
    Timing: TimingSchema,
    UserPageLoadMetricV5: UserPageLoadMetricV5Schema,
  })
  .get('/pagespeedonline/v5/runPagespeed', ({ query }) => { throw new Error('Not implemented') }, {
    query: PagespeedonlineModel.pagespeedonlinePagespeedapiRunpagespeedQuery,
    response: { 200: 'PagespeedApiPagespeedResponseV5' },
    detail: {
      tags: ['pagespeedapi'],
      description:
        'Runs PageSpeed analysis on the page at the specified URL, and returns PageSpeed scores, a list of suggestions to make that page faster, and other information.',
      operationId: 'pagespeedonline.pagespeedapi.runpagespeed',
      security: [{ Oauth2: ['openid'], Oauth2c: ['openid'] }],
    },
  })
