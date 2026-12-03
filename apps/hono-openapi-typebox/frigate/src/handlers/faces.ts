import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BodyRecognizeFaceFacesRecognizePostSchema,
  BodyRegisterFaceFacesNameRegisterPostSchema,
  DeleteFaceImagesBodySchema,
  FaceRecognitionResponseSchema,
  FacesResponseSchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  RenameFaceBodySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const facesHandler = new Hono()
  .get(
    '/faces',
    describeRoute({
      tags: ['Classification'],
      summary: 'Get all registered faces',
      description:
        '**Access:** Admin role required.\n\nReturns a dictionary mapping face names to lists of image filenames.\n    Each key represents a registered face name, and the value is a list of image\n    files associated with that face. Supported image formats include .webp, .png,\n    .jpg, and .jpeg.',
      operationId: 'get_faces_faces_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FacesResponseSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/reprocess',
    describeRoute({
      tags: ['Classification'],
      summary: 'Reprocess a face training image',
      description:
        '**Access:** Admin role required.\n\nReprocesses a face training image to update the prediction.\n    Requires face recognition to be enabled in the configuration. The training file\n    must exist in the faces/train directory. Returns a success response or an error\n    message if face recognition is not enabled or the training file is invalid.',
      operationId: 'reclassify_face_faces_reprocess_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/train/:name/classify',
    describeRoute({
      tags: ['Classification'],
      summary: 'Classify and save a face training image',
      description:
        "**Access:** Admin role required.\n\nAdds a training image to a specific face name for face recognition.\n    Accepts either a training file from the train directory or an event_id to extract\n    the face from. The image is saved to the face's directory and the face classifier\n    is cleared to incorporate the new training data. Returns a success message with\n    the new filename or an error if face recognition is not enabled, the file/event\n    is invalid, or the face cannot be extracted.",
      operationId: 'train_face_faces_train__name__classify_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/create',
    describeRoute({
      tags: ['Classification'],
      summary: 'Create a new face name',
      description:
        '**Access:** Admin role required.\n\nCreates a new folder for a face name in the faces directory.\n    This is used to organize face training images. The face name is sanitized and\n    spaces are replaced with underscores. Returns a success message or an error if\n    face recognition is not enabled.',
      operationId: 'create_face_faces__name__create_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/register',
    describeRoute({
      tags: ['Classification'],
      summary: 'Register a face image',
      description:
        '**Access:** Admin role required.\n\nRegisters a face image for a specific face name by uploading an image file.\n    The uploaded image is processed and added to the face recognition system. Returns a\n    success response with details about the registration, or an error if face recognition\n    is not enabled or the image cannot be processed.',
      operationId: 'register_face_faces__name__register_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('form', toStandardSchemaV1(BodyRegisterFaceFacesNameRegisterPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/recognize',
    describeRoute({
      tags: ['Classification'],
      summary: 'Recognize a face from an uploaded image',
      description:
        '**Access:** Admin role required.\n\nRecognizes a face from an uploaded image file by comparing it against\n    registered faces in the system. Returns the recognized face name and confidence score,\n    or an error if face recognition is not enabled or the image cannot be processed.',
      operationId: 'recognize_face_faces_recognize_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FaceRecognitionResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('form', toStandardSchemaV1(BodyRecognizeFaceFacesRecognizePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/reclassify',
    describeRoute({
      tags: ['Classification'],
      summary: 'Reclassify a face image to a different name',
      description:
        "**Access:** Admin role required.\n\nMoves a single face image from one person's folder to another.\n    The image is moved and renamed, and the face classifier is cleared to\n    incorporate the change. Returns a success message or an error if the\n    image or target name is invalid.",
      operationId: 'reclassify_face_image_faces__name__reclassify_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Any())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faces/:name/delete',
    describeRoute({
      tags: ['Classification'],
      summary: 'Delete face images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific face images for a given face name. The image IDs must belong\n    to the specified face folder. To delete an entire face folder, all image IDs in that\n    folder must be sent. Returns a success message or an error if face recognition is not enabled.',
      operationId: 'deregister_faces_faces__name__delete_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(DeleteFaceImagesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/faces/:old_name/rename',
    describeRoute({
      tags: ['Classification'],
      summary: 'Rename a face name',
      description:
        '**Access:** Admin role required.\n\nRenames a face name in the system. The old name must exist and the new\n    name must be valid. Returns a success message or an error if face recognition is not enabled.',
      operationId: 'rename_face_faces__old_name__rename_put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ old_name: Type.String() }))),
    validator('json', toStandardSchemaV1(RenameFaceBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
