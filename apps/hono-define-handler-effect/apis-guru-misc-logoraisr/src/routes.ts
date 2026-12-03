import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ColorSchema = Schema.Struct({
  blue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'RGB-Blue color value' }),
  ),
  green: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'RGB-Green color value.' }),
  ),
  hex: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Hex-label of this color.' }),
  ),
  number_of_pixel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of pixels that holds this color.',
    }),
  ),
  percentage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Percentage of pixels that holds this color.' }),
  ),
  red: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'RGB-Red color value.' }),
  ),
})

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const FileResponseSchema = Schema.Struct({
  file_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Returns the file_id. To apply processes to the uploaded file, this file_id must be referenced in the API-calls.',
    }),
  ),
})

export type FileResponse = Schema.Schema.Type<typeof FileResponseSchema>

export const PreviewResponseSchema = Schema.Struct({
  preview_img_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'Url from which the preview file can be downloaded.' }),
  ),
})

export type PreviewResponse = Schema.Schema.Type<typeof PreviewResponseSchema>

export const ProcessSchema = Schema.Struct({
  crop: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Crops the image according to the specified mechanism. If you specify the size "WidthexHeight", the image will be cropped centered. If coordinates "x1,y1,x2,y2" are given, the image is cropped according to the coordinates. The image will be cropped to the size of the stories if "faces" are specified as. Example Centered: "crop": "200x300". Example Region: "crop": "200,300,150,300". Example Faces: "crop": "faces".',
    }),
  ),
  flip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flips the image around the horizontal axis, from top to bottom. Example: "flip": true',
    }),
  ),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Mirrors the image around the vertical axis, i.e. from right to left. Example: "mirror": true',
    }),
  ),
  processing_algorithm: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Schlüssel welcher Verarbeitungs-Algorithmus angewendet wird. Zur Auswahl stehen "logo-to-vector", "logo-super-resolution", "logo-segmentation" und "image-processing".',
  }),
  resize: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Changes the size of the image according to the specified size. Example: "resize": "200x300".',
    }),
  ),
  rotate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(360),
    ).annotate({
      description:
        'Rotates the image around the center according to the specified degree. Example: "rotate": 90',
    }),
  ),
})

export type Process = Schema.Schema.Type<typeof ProcessSchema>

export const ProjectSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The Date when the project was created.' }),
  ),
  file_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Id of the file on which the process was applied.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the created project.' }),
  ),
  paypal_payment_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Id of the paypal payment.' }),
  ),
  process: Schema.optionalKey(ProcessSchema),
  process_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Process which should applied. Processes are "color-classification".',
  }),
  project_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of the created project.' }),
  ),
  project_title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Name of the project with which it was saved.' }),
  ),
  result_file_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Id of the result file which the process created.',
    }),
  ),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectRequestSchema = Schema.Struct({
  file_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the file on which the process is to be applied.',
  }),
  process: Schema.optionalKey(ProcessSchema),
  project_title: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Name of the project with which it is saved.' }),
})

export type ProjectRequest = Schema.Schema.Type<typeof ProjectRequestSchema>

export const ProjectResponseSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the created project.' }),
  ),
  project_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of the created project.' }),
  ),
  result_file_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Id of the result_file. This id must be specified to create the result_file_url.',
    }),
  ),
})

export type ProjectResponse = Schema.Schema.Type<typeof ProjectResponseSchema>

export const ResultSchema = Schema.Struct({
  colors: Schema.optionalKey(Schema.Array(ColorSchema)),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Height of image.' }),
  ),
  number_of_pixel_in_image: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pixel in image.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Width of image.' }),
  ),
})

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const ReportSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The Date when the report was created.' }),
  ),
  file_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the file on which the report was applied.',
  }),
  process_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Process_id of the process which was applied. Processes are "color-classification".',
  }),
  report_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of the created report.',
  }),
  result: Schema.optionalKey(ResultSchema),
  result_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Result_id of the result which was created.',
  }),
})

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ReportRequestSchema = Schema.Struct({
  file_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Id of the file on which the process is to be applied.',
  }),
  process: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Process which should applied. Processes are "color-classification".',
  }),
})

export type ReportRequest = Schema.Schema.Type<typeof ReportRequestSchema>

export const ReportResponseSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The Date when the project was created.' }),
  ),
  file_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Id of the file on which the process was applied.' }),
  ),
  processing_algorithm: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Process which was applied. Processes are "color-classification".' }),
  ),
  report_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of the report which was created.',
    }),
  ),
  result: Schema.optionalKey(ResultSchema),
})

export type ReportResponse = Schema.Schema.Type<typeof ReportResponseSchema>

export const ResultResponseSchema = Schema.Struct({
  result_file_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({ description: 'Url from which the result file can be downloaded.' }),
  ),
})

export type ResultResponse = Schema.Schema.Type<typeof ResultResponseSchema>

export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getPreviewsFileIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PreviewResponseSchema),
})

export const getProcessesIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProcessSchema),
})

export const getProjectsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const postProjectsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProjectRequestSchema),
  response: Schema.toStandardSchemaV1(ProjectResponseSchema),
})

export const getProjectsProjectNumberIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_number: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getReportsIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const postReportsIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportRequestSchema),
  response: Schema.toStandardSchemaV1(ReportResponseSchema),
})

export const getReportsReportNumberIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_number: Schema.String })),
  response: Schema.toStandardSchemaV1(ReportSchema),
})

export const getResultsResultFileIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ result_file_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResultResponseSchema),
})

export const postUploadsIndexHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileResponseSchema),
})
