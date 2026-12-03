import { Elysia } from 'elysia'
import {
  AdBreakSchema,
  AnimationSchema,
  AnimationEndSchema,
  AnimationFadeSchema,
  AnimationStaticSchema,
  AudioSchema,
  AudioMappingSchema,
  AudioStreamSchema,
  BwdifConfigSchema,
  ColorSchema,
  CropSchema,
  DeblockSchema,
  DeinterlaceSchema,
  DenoiseSchema,
  EditAtomSchema,
  ElementaryStreamSchema,
  EmptySchema,
  H264CodecSettingsSchema,
  H265CodecSettingsSchema,
  ImageSchema,
  InputSchema,
  JobSchema,
  JobConfigSchema,
  JobTemplateSchema,
  ListJobTemplatesResponseSchema,
  ListJobsResponseSchema,
  ManifestSchema,
  MuxStreamSchema,
  NormalizedCoordinateSchema,
  OutputSchema,
  OverlaySchema,
  PadSchema,
  PreprocessingConfigSchema,
  PubsubDestinationSchema,
  SegmentSettingsSchema,
  SpriteSheetSchema,
  StatusSchema,
  TextMappingSchema,
  TextStreamSchema,
  VideoStreamSchema,
  Vp9CodecSettingsSchema,
  YadifConfigSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AdBreak: AdBreakSchema,
    Animation: AnimationSchema,
    AnimationEnd: AnimationEndSchema,
    AnimationFade: AnimationFadeSchema,
    AnimationStatic: AnimationStaticSchema,
    Audio: AudioSchema,
    AudioMapping: AudioMappingSchema,
    AudioStream: AudioStreamSchema,
    BwdifConfig: BwdifConfigSchema,
    Color: ColorSchema,
    Crop: CropSchema,
    Deblock: DeblockSchema,
    Deinterlace: DeinterlaceSchema,
    Denoise: DenoiseSchema,
    EditAtom: EditAtomSchema,
    ElementaryStream: ElementaryStreamSchema,
    Empty: EmptySchema,
    H264CodecSettings: H264CodecSettingsSchema,
    H265CodecSettings: H265CodecSettingsSchema,
    Image: ImageSchema,
    Input: InputSchema,
    Job: JobSchema,
    JobConfig: JobConfigSchema,
    JobTemplate: JobTemplateSchema,
    ListJobTemplatesResponse: ListJobTemplatesResponseSchema,
    ListJobsResponse: ListJobsResponseSchema,
    Manifest: ManifestSchema,
    MuxStream: MuxStreamSchema,
    NormalizedCoordinate: NormalizedCoordinateSchema,
    Output: OutputSchema,
    Overlay: OverlaySchema,
    Pad: PadSchema,
    PreprocessingConfig: PreprocessingConfigSchema,
    PubsubDestination: PubsubDestinationSchema,
    SegmentSettings: SegmentSettingsSchema,
    SpriteSheet: SpriteSheetSchema,
    Status: StatusSchema,
    TextMapping: TextMappingSchema,
    TextStream: TextStreamSchema,
    VideoStream: VideoStreamSchema,
    Vp9CodecSettings: Vp9CodecSettingsSchema,
    YadifConfig: YadifConfigSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.transcoderProjectsLocationsJobTemplatesGetParams,
    query: V1Model.transcoderProjectsLocationsJobTemplatesGetQuery,
    response: { 200: 'JobTemplate' },
    detail: {
      tags: ['projects'],
      description: 'Returns the job template data.',
      operationId: 'transcoder.projects.locations.jobTemplates.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.transcoderProjectsLocationsJobTemplatesDeleteParams,
    query: V1Model.transcoderProjectsLocationsJobTemplatesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a job template.',
      operationId: 'transcoder.projects.locations.jobTemplates.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/jobTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.transcoderProjectsLocationsJobTemplatesListParams,
    query: V1Model.transcoderProjectsLocationsJobTemplatesListQuery,
    response: { 200: 'ListJobTemplatesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists job templates in the specified region.',
      operationId: 'transcoder.projects.locations.jobTemplates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/jobTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.transcoderProjectsLocationsJobTemplatesCreateParams,
    query: V1Model.transcoderProjectsLocationsJobTemplatesCreateQuery,
    body: 'JobTemplate',
    response: { 200: 'JobTemplate' },
    detail: {
      tags: ['projects'],
      description: 'Creates a job template in the specified region.',
      operationId: 'transcoder.projects.locations.jobTemplates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.transcoderProjectsLocationsJobsListParams,
    query: V1Model.transcoderProjectsLocationsJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists jobs in the specified region.',
      operationId: 'transcoder.projects.locations.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/jobs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.transcoderProjectsLocationsJobsCreateParams,
    query: V1Model.transcoderProjectsLocationsJobsCreateQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description: 'Creates a job in the specified region.',
      operationId: 'transcoder.projects.locations.jobs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
