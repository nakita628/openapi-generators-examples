import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
} from '../components'

export const sharedHandler = new Hono()
  .get(
    '/Shared/ColorTransformationAttributes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a ColorTransformationAttributes object by its primary key (id)',
      operationId: 'shared_colortransformationattributes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SharedColorTransformationAttributesSchema),
              ),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ColorTransformationAttributes: Get by Id',
      tags: ['Shared/ColorTransformationAttributes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTransformations/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a ColorTransformations object by its primary key (id)',
      operationId: 'shared_colortransformations_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedColorTransformationsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ColorTransformations: Get by Id',
      tags: ['Shared/ColorTransformations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTypes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the ColorTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_colortypes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SharedColorTypesSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ColorTypes: List All Possible Types',
      tags: ['Shared/ColorTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTypes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_colortypes_typeid_get_type_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedColorTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ColorTypes: Get By Type Id',
      tags: ['Shared/ColorTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ColorTypes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a ColorTypes object by its primary key (id)',
      operationId: 'shared_colortypes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedColorTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ColorTypes: Get by Id',
      tags: ['Shared/ColorTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/DashTypes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the DashTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_dashtypes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SharedDashTypesSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DashTypes: List All Possible Types',
      tags: ['Shared/DashTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/DashTypes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_dashtypes_typeid_get_type_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedDashTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DashTypes: Get By Type Id',
      tags: ['Shared/DashTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/DashTypes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a DashTypes object by its primary key (id)',
      operationId: 'shared_dashtypes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedDashTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'DashTypes: Get by Id',
      tags: ['Shared/DashTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/EffectAttributes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a EffectAttributes object by its primary key (id)',
      operationId: 'shared_effectattributes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedEffectAttributesSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'EffectAttributes: Get by Id',
      tags: ['Shared/EffectAttributes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/EffectTypes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the EffectTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_effecttypes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SharedEffectTypesSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'EffectTypes: List All Possible Types',
      tags: ['Shared/EffectTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/EffectTypes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_effecttypes_typeid_get_type_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedEffectTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'EffectTypes: Get By Type Id',
      tags: ['Shared/EffectTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/EffectTypes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a EffectTypes object by its primary key (id)',
      operationId: 'shared_effecttypes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedEffectTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'EffectTypes: Get by Id',
      tags: ['Shared/EffectTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Effects/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a Effects object by its primary key (id)',
      operationId: 'shared_effects_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedEffectsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Effects: Get by Id',
      tags: ['Shared/Effects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/FillMap/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a FillMap object by its primary key (id)',
      operationId: 'shared_fillmap_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedFillMapSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'FillMap: Get by Id',
      tags: ['Shared/FillMap'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/FillTypes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the FillTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_filltypes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SharedFillTypesSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'FillTypes: List All Possible Types',
      tags: ['Shared/FillTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/FillTypes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_filltypes_typeid_get_type_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedFillTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'FillTypes: Get By Type Id',
      tags: ['Shared/FillTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/FillTypes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a FillTypes object by its primary key (id)',
      operationId: 'shared_filltypes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedFillTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'FillTypes: Get by Id',
      tags: ['Shared/FillTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/GradientFills/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a GradientFills object by its primary key (id)',
      operationId: 'shared_gradientfills_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedGradientFillsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'GradientFills: Get by Id',
      tags: ['Shared/GradientFills'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/GradientStops/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a GradientStops object by its primary key (id)',
      operationId: 'shared_gradientstops_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedGradientStopsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'GradientStops: Get by Id',
      tags: ['Shared/GradientStops'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/ImageFills/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a ImageFills object by its primary key (id)',
      operationId: 'shared_imagefills_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedImageFillsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'ImageFills: Get by Id',
      tags: ['Shared/ImageFills'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndSizes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the LineEndSizes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_lineendsizes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SharedLineEndSizesSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineEndSizes: List All Possible Types',
      tags: ['Shared/LineEndSizes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndSizes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_lineendsizes_typeid_get_type_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLineEndSizesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineEndSizes: Get By Type Id',
      tags: ['Shared/LineEndSizes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndSizes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a LineEndSizes object by its primary key (id)',
      operationId: 'shared_lineendsizes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLineEndSizesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineEndSizes: Get by Id',
      tags: ['Shared/LineEndSizes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndTypes',
    describeRoute({
      description:
        'List Types: Use this method to retreive a list of possible options for the LineEndTypes type. Use the Id from oneof the returned elements on to make changes to elements in the Shared object space.',
      operationId: 'shared_lineendtypes_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SharedLineEndTypesSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineEndTypes: List All Possible Types',
      tags: ['Shared/LineEndTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndTypes/TypeId/:type_id',
    describeRoute({
      description:
        'This endpoint returns Type metadata from an integer type_id that can found on objects throughout the api.',
      operationId: 'shared_lineendtypes_typeid_get_type_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLineEndTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineEndTypes: Get By Type Id',
      tags: ['Shared/LineEndTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/LineEndTypes/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a LineEndTypes object by its primary key (id)',
      operationId: 'shared_lineendtypes_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedLineEndTypesSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'LineEndTypes: Get by Id',
      tags: ['Shared/LineEndTypes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Lines/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Lines object by its primary key (id)',
      operationId: 'shared_lines_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SharedLinesSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Lines: Get by Id',
      tags: ['Shared/Lines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Paragraph/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a Paragraph object by its primary key (id)',
      operationId: 'shared_paragraph_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedParagraphSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Paragraph: Get by Id',
      tags: ['Shared/Paragraph'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/SolidFills/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a SolidFills object by its primary key (id)',
      operationId: 'shared_solidfills_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedSolidFillsSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'SolidFills: Get by Id',
      tags: ['Shared/SolidFills'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/Text/:id',
    describeRoute({
      description: 'Get by Id: Use this method to retrieve a Text object by its primary key (id)',
      operationId: 'shared_text_get_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SharedTextSchema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Text: Get by Id',
      tags: ['Shared/Text'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shared/TextContainer/:id',
    describeRoute({
      description:
        'Get by Id: Use this method to retrieve a TextContainer object by its primary key (id)',
      operationId: 'shared_textcontainer_get_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SharedTextContainerSchema)),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'TextContainer: Get by Id',
      tags: ['Shared/TextContainer'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
