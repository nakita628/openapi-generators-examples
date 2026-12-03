import { Elysia } from 'elysia'
import {
  AdultInfoSchema,
  BoundingRectSchema,
  CategorySchema,
  CategoryDetailSchema,
  CelebritiesModelSchema,
  ColorInfoSchema,
  ComputerVisionErrorSchema,
  DetectedBrandSchema,
  DetectedObjectSchema,
  FaceDescriptionSchema,
  FaceRectangleSchema,
  ImageAnalysisSchema,
  ImageCaptionSchema,
  ImageDescriptionDetailsSchema,
  ImageMetadataSchema,
  ImageTagSchema,
  ImageTypeSchema,
  ImageUrlSchema,
  LandmarksModelSchema,
  ObjectHierarchySchema,
} from '../../components/schemas'
import { AnalyzeModel } from './model'

export const analyze = new Elysia()
  .model({
    AdultInfo: AdultInfoSchema,
    BoundingRect: BoundingRectSchema,
    Category: CategorySchema,
    CategoryDetail: CategoryDetailSchema,
    CelebritiesModel: CelebritiesModelSchema,
    ColorInfo: ColorInfoSchema,
    ComputerVisionError: ComputerVisionErrorSchema,
    DetectedBrand: DetectedBrandSchema,
    DetectedObject: DetectedObjectSchema,
    FaceDescription: FaceDescriptionSchema,
    FaceRectangle: FaceRectangleSchema,
    ImageAnalysis: ImageAnalysisSchema,
    ImageCaption: ImageCaptionSchema,
    ImageDescriptionDetails: ImageDescriptionDetailsSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageTag: ImageTagSchema,
    ImageType: ImageTypeSchema,
    ImageUrl: ImageUrlSchema,
    LandmarksModel: LandmarksModelSchema,
    ObjectHierarchy: ObjectHierarchySchema,
  })
  .post('/analyze', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AnalyzeModel.AnalyzeImageQuery,
    body: 'ImageUrl',
    response: { 200: 'ImageAnalysis', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'This operation extracts a rich set of visual features based on the image content.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL. Within your request, there is an optional parameter to allow you to choose which features to return. By default, image categories are returned in the response.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'AnalyzeImage',
    },
  })
