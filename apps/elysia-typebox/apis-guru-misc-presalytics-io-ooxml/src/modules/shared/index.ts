import { Elysia, t } from 'elysia'
import {
  ProblemDetailsSchema,
  SharedColorTransformationAttributesSchema,
  SharedColorTransformationsSchema,
  SharedColorTypesSchema,
  SharedDashTypesSchema,
  SharedEffectAttributesSchema,
  SharedEffectTypesSchema,
  SharedEffectsSchema,
  SharedFillMapSchema,
  SharedFillTypesSchema,
  SharedGradientFillsSchema,
  SharedGradientStopsSchema,
  SharedImageFillsSchema,
  SharedLineEndSizesSchema,
  SharedLineEndTypesSchema,
  SharedLinesSchema,
  SharedParagraphSchema,
  SharedSolidFillsSchema,
  SharedTextSchema,
  SharedTextContainerSchema,
} from '../../components/schemas'
import { SharedModel } from './model'

export const shared = new Elysia()
  .model({
    ProblemDetails: ProblemDetailsSchema,
    SharedColorTransformationAttributes: SharedColorTransformationAttributesSchema,
    SharedColorTransformations: SharedColorTransformationsSchema,
    SharedColorTypes: SharedColorTypesSchema,
    SharedDashTypes: SharedDashTypesSchema,
    SharedEffectAttributes: SharedEffectAttributesSchema,
    SharedEffectTypes: SharedEffectTypesSchema,
    SharedEffects: SharedEffectsSchema,
    SharedFillMap: SharedFillMapSchema,
    SharedFillTypes: SharedFillTypesSchema,
    SharedGradientFills: SharedGradientFillsSchema,
    SharedGradientStops: SharedGradientStopsSchema,
    SharedImageFills: SharedImageFillsSchema,
    SharedLineEndSizes: SharedLineEndSizesSchema,
    SharedLineEndTypes: SharedLineEndTypesSchema,
    SharedLines: SharedLinesSchema,
    SharedParagraph: SharedParagraphSchema,
    SharedSolidFills: SharedSolidFillsSchema,
    SharedText: SharedTextSchema,
    SharedTextContainer: SharedTextContainerSchema,
  })
  .get('/Shared/ColorTransformationAttributes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_colortransformationattributes_get_idParams,
    response: { 200: 'SharedColorTransformationAttributes', 401: t.Void() },
    detail: {
      tags: ['Shared/ColorTransformationAttributes'],
      summary: 'ColorTransformationAttributes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorTransformationAttributes object by its primary key (id)',
      operationId: 'shared_colortransformationattributes_get_id',
    },
  })
  .get('/Shared/ColorTransformations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_colortransformations_get_idParams,
    response: { 200: 'SharedColorTransformations', 401: t.Void() },
    detail: {
      tags: ['Shared/ColorTransformations'],
      summary: 'ColorTransformations: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorTransformations object by its primary key (id)',
      operationId: 'shared_colortransformations_get_id',
    },
  })
  .get('/Shared/ColorTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharedModel.shared_colortypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Shared/ColorTypes'],
      summary: 'ColorTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the ColorTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_colortypes_get',
    },
  })
  .get('/Shared/ColorTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_colortypes_typeid_get_type_idParams,
    response: { 200: 'SharedColorTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/ColorTypes'],
      summary: 'ColorTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_colortypes_typeid_get_type_id',
    },
  })
  .get('/Shared/ColorTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_colortypes_get_idParams,
    response: { 200: 'SharedColorTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/ColorTypes'],
      summary: 'ColorTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ColorTypes object by its primary key (id)',
      operationId: 'shared_colortypes_get_id',
    },
  })
  .get('/Shared/DashTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharedModel.shared_dashtypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Shared/DashTypes'],
      summary: 'DashTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the DashTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_dashtypes_get',
    },
  })
  .get('/Shared/DashTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_dashtypes_typeid_get_type_idParams,
    response: { 200: 'SharedDashTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/DashTypes'],
      summary: 'DashTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_dashtypes_typeid_get_type_id',
    },
  })
  .get('/Shared/DashTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_dashtypes_get_idParams,
    response: { 200: 'SharedDashTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/DashTypes'],
      summary: 'DashTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a DashTypes object by its primary key (id)',
      operationId: 'shared_dashtypes_get_id',
    },
  })
  .get('/Shared/EffectAttributes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_effectattributes_get_idParams,
    response: { 200: 'SharedEffectAttributes', 401: t.Void() },
    detail: {
      tags: ['Shared/EffectAttributes'],
      summary: 'EffectAttributes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a EffectAttributes object by its primary key (id)',
      operationId: 'shared_effectattributes_get_id',
    },
  })
  .get('/Shared/EffectTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharedModel.shared_effecttypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Shared/EffectTypes'],
      summary: 'EffectTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the EffectTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_effecttypes_get',
    },
  })
  .get('/Shared/EffectTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_effecttypes_typeid_get_type_idParams,
    response: { 200: 'SharedEffectTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/EffectTypes'],
      summary: 'EffectTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_effecttypes_typeid_get_type_id',
    },
  })
  .get('/Shared/EffectTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_effecttypes_get_idParams,
    response: { 200: 'SharedEffectTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/EffectTypes'],
      summary: 'EffectTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a EffectTypes object by its primary key (id)',
      operationId: 'shared_effecttypes_get_id',
    },
  })
  .get('/Shared/Effects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_effects_get_idParams,
    response: { 200: 'SharedEffects', 401: t.Void() },
    detail: {
      tags: ['Shared/Effects'],
      summary: 'Effects: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Effects object by its primary key (id)',
      operationId: 'shared_effects_get_id',
    },
  })
  .get('/Shared/FillMap/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_fillmap_get_idParams,
    response: { 200: 'SharedFillMap', 401: t.Void() },
    detail: {
      tags: ['Shared/FillMap'],
      summary: 'FillMap: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a FillMap object by its primary key (id)',
      operationId: 'shared_fillmap_get_id',
    },
  })
  .get('/Shared/FillTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharedModel.shared_filltypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Shared/FillTypes'],
      summary: 'FillTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the FillTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_filltypes_get',
    },
  })
  .get('/Shared/FillTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_filltypes_typeid_get_type_idParams,
    response: { 200: 'SharedFillTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/FillTypes'],
      summary: 'FillTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_filltypes_typeid_get_type_id',
    },
  })
  .get('/Shared/FillTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_filltypes_get_idParams,
    response: { 200: 'SharedFillTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/FillTypes'],
      summary: 'FillTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a FillTypes object by its primary key (id)',
      operationId: 'shared_filltypes_get_id',
    },
  })
  .get('/Shared/GradientFills/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_gradientfills_get_idParams,
    response: { 200: 'SharedGradientFills', 401: t.Void() },
    detail: {
      tags: ['Shared/GradientFills'],
      summary: 'GradientFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GradientFills object by its primary key (id)',
      operationId: 'shared_gradientfills_get_id',
    },
  })
  .get('/Shared/GradientStops/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_gradientstops_get_idParams,
    response: { 200: 'SharedGradientStops', 401: t.Void() },
    detail: {
      tags: ['Shared/GradientStops'],
      summary: 'GradientStops: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a GradientStops object by its primary key (id)',
      operationId: 'shared_gradientstops_get_id',
    },
  })
  .get('/Shared/ImageFills/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_imagefills_get_idParams,
    response: { 200: 'SharedImageFills', 401: t.Void() },
    detail: {
      tags: ['Shared/ImageFills'],
      summary: 'ImageFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a ImageFills object by its primary key (id)',
      operationId: 'shared_imagefills_get_id',
    },
  })
  .get('/Shared/LineEndSizes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharedModel.shared_lineendsizes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Shared/LineEndSizes'],
      summary: 'LineEndSizes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the LineEndSizes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_lineendsizes_get',
    },
  })
  .get('/Shared/LineEndSizes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_lineendsizes_typeid_get_type_idParams,
    response: { 200: 'SharedLineEndSizes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/LineEndSizes'],
      summary: 'LineEndSizes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_lineendsizes_typeid_get_type_id',
    },
  })
  .get('/Shared/LineEndSizes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_lineendsizes_get_idParams,
    response: { 200: 'SharedLineEndSizes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/LineEndSizes'],
      summary: 'LineEndSizes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a LineEndSizes object by its primary key (id)',
      operationId: 'shared_lineendsizes_get_id',
    },
  })
  .get('/Shared/LineEndTypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharedModel.shared_lineendtypes_getResponse200,
      400: 'ProblemDetails',
      401: t.Void(),
    },
    detail: {
      tags: ['Shared/LineEndTypes'],
      summary: 'LineEndTypes: List All Possible Types',
      description:
        'List Types: Use this method to retreive a list of possible options for the LineEndTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_lineendtypes_get',
    },
  })
  .get('/Shared/LineEndTypes/TypeId/:type_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_lineendtypes_typeid_get_type_idParams,
    response: { 200: 'SharedLineEndTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/LineEndTypes'],
      summary: 'LineEndTypes: Get By Type Id',
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_lineendtypes_typeid_get_type_id',
    },
  })
  .get('/Shared/LineEndTypes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_lineendtypes_get_idParams,
    response: { 200: 'SharedLineEndTypes', 400: 'ProblemDetails', 401: t.Void() },
    detail: {
      tags: ['Shared/LineEndTypes'],
      summary: 'LineEndTypes: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a LineEndTypes object by its primary key (id)',
      operationId: 'shared_lineendtypes_get_id',
    },
  })
  .get('/Shared/Lines/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_lines_get_idParams,
    response: { 200: 'SharedLines', 401: t.Void() },
    detail: {
      tags: ['Shared/Lines'],
      summary: 'Lines: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Lines object by its primary key (id)',
      operationId: 'shared_lines_get_id',
    },
  })
  .get('/Shared/Paragraph/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_paragraph_get_idParams,
    response: { 200: 'SharedParagraph', 401: t.Void() },
    detail: {
      tags: ['Shared/Paragraph'],
      summary: 'Paragraph: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a Paragraph object by its primary key (id)',
      operationId: 'shared_paragraph_get_id',
    },
  })
  .get('/Shared/SolidFills/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_solidfills_get_idParams,
    response: { 200: 'SharedSolidFills', 401: t.Void() },
    detail: {
      tags: ['Shared/SolidFills'],
      summary: 'SolidFills: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a SolidFills object by its primary key (id)',
      operationId: 'shared_solidfills_get_id',
    },
  })
  .get('/Shared/Text/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_text_get_idParams,
    response: { 200: 'SharedText', 401: t.Void() },
    detail: {
      tags: ['Shared/Text'],
      summary: 'Text: Get by Id',
      description: 'Get by Id: Use this method to retrieve a Text object by its primary key (id)',
      operationId: 'shared_text_get_id',
    },
  })
  .get('/Shared/TextContainer/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedModel.shared_textcontainer_get_idParams,
    response: { 200: 'SharedTextContainer', 401: t.Void() },
    detail: {
      tags: ['Shared/TextContainer'],
      summary: 'TextContainer: Get by Id',
      description:
        'Get by Id: Use this method to retrieve a TextContainer object by its primary key (id)',
      operationId: 'shared_textcontainer_get_id',
    },
  })
