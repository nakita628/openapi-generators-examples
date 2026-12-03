import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ColorSchema = type({
  'blue?': type('number.integer').describe('RGB-Blue color value'),
  'green?': type('number.integer').describe('RGB-Green color value.'),
  'hex?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Hex-label of this color.'),
  'number_of_pixel?': type('number.integer').describe('Number of pixels that holds this color.'),
  'percentage?': type('string').describe('Percentage of pixels that holds this color.'),
  'red?': type('number.integer').describe('RGB-Red color value.'),
})

export type Color = typeof ColorSchema.infer

export const FileResponseSchema = type({
  'file_id?': type('string.uuid').describe(
    'Returns the file_id. To apply processes to the uploaded file, this file_id must be referenced in the API-calls.',
  ),
})

export type FileResponse = typeof FileResponseSchema.infer

export const PreviewResponseSchema = type({
  'preview_img_url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Url from which the preview file can be downloaded.'),
})

export type PreviewResponse = typeof PreviewResponseSchema.infer

export const ProcessSchema = type({
  'crop?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Crops the image according to the specified mechanism. If you specify the size "WidthexHeight", the image will be cropped centered. If coordinates "x1,y1,x2,y2" are given, the image is cropped according to the coordinates. The image will be cropped to the size of the stories if "faces" are specified as. Example Centered: "crop": "200x300". Example Region: "crop": "200,300,150,300". Example Faces: "crop": "faces".',
    ),
  'flip?': type('boolean').describe(
    'Flips the image around the horizontal axis, from top to bottom. Example: "flip": true',
  ),
  'mirror?': type('boolean').describe(
    'Mirrors the image around the vertical axis, i.e. from right to left. Example: "mirror": true',
  ),
  processing_algorithm: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Schlüssel welcher Verarbeitungs-Algorithmus angewendet wird. Zur Auswahl stehen "logo-to-vector", "logo-super-resolution", "logo-segmentation" und "image-processing".',
    ),
  'resize?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Changes the size of the image according to the specified size. Example: "resize": "200x300".',
    ),
  'rotate?': type('number.integer >= 0 & number.integer <= 360').describe(
    'Rotates the image around the center according to the specified degree. Example: "rotate": 90',
  ),
})

export type Process = typeof ProcessSchema.infer

export const ProjectSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Date when the project was created.'),
  'file_id?': type('string.uuid').describe('Id of the file on which the process was applied.'),
  'id?': type('number.integer').describe('Id of the created project.'),
  'paypal_payment_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Id of the paypal payment.'),
  'process?': ProcessSchema,
  process_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Process which should applied. Processes are "color-classification".'),
  'project_number?': type('number.integer').describe('Number of the created project.'),
  'project_title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the project with which it was saved.'),
  'result_file_id?': type('string.uuid').describe(
    'Id of the result file which the process created.',
  ),
})

export type Project = typeof ProjectSchema.infer

export const ProjectRequestSchema = type({
  file_id: type('string.uuid').describe('Id of the file on which the process is to be applied.'),
  'process?': ProcessSchema,
  project_title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the project with which it is saved.'),
})

export type ProjectRequest = typeof ProjectRequestSchema.infer

export const ProjectResponseSchema = type({
  'project_id?': type('number.integer').describe('Id of the created project.'),
  'project_number?': type('number.integer').describe('Number of the created project.'),
  'result_file_id?': type('string.uuid').describe(
    'Id of the result_file. This id must be specified to create the result_file_url.',
  ),
})

export type ProjectResponse = typeof ProjectResponseSchema.infer

export const ResultSchema = type({
  'colors?': type(ColorSchema).array(),
  'height?': type('number.integer').describe('Height of image.'),
  'number_of_pixel_in_image?': type('number.integer').describe('Number of pixel in image.'),
  'width?': type('number.integer').describe('Width of image.'),
})

export type Result = typeof ResultSchema.infer

export const ReportSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Date when the report was created.'),
  file_id: type('string.uuid').describe('Id of the file on which the report was applied.'),
  process_id: type('number.integer').describe(
    'Process_id of the process which was applied. Processes are "color-classification".',
  ),
  report_number: type('number.integer').describe('Number of the created report.'),
  'result?': ResultSchema,
  result_id: type('number.integer').describe('Result_id of the result which was created.'),
})

export type Report = typeof ReportSchema.infer

export const ReportRequestSchema = type({
  file_id: type('string.uuid').describe('Id of the file on which the process is to be applied.'),
  process: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Process which should applied. Processes are "color-classification".'),
})

export type ReportRequest = typeof ReportRequestSchema.infer

export const ReportResponseSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Date when the project was created.'),
  'file_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Id of the file on which the process was applied.'),
  'processing_algorithm?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Process which was applied. Processes are "color-classification".'),
  'report_number?': type('number.integer').describe('Number of the report which was created.'),
  'result?': ResultSchema,
})

export type ReportResponse = typeof ReportResponseSchema.infer

export const ResultResponseSchema = type({
  'result_file_url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Url from which the result file can be downloaded.'),
})

export type ResultResponse = typeof ResultResponseSchema.infer

export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getPreviewsFileIdIndexHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
  response: { '~standard': PreviewResponseSchema['~standard'] },
})

export const getProcessesIndexHandler = defineHandler({
  response: { '~standard': ProcessSchema['~standard'] },
})

export const getProjectsIndexHandler = defineHandler({
  response: { '~standard': ProjectSchema['~standard'] },
})

export const postProjectsIndexHandler = defineHandler({
  json: { '~standard': ProjectRequestSchema['~standard'] },
  response: { '~standard': ProjectResponseSchema['~standard'] },
})

export const getProjectsProjectNumberIndexHandler = defineHandler({
  param: { '~standard': type({ project_number: 'string' })['~standard'] },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const getReportsIndexHandler = defineHandler({
  response: { '~standard': ReportSchema['~standard'] },
})

export const postReportsIndexHandler = defineHandler({
  json: { '~standard': ReportRequestSchema['~standard'] },
  response: { '~standard': ReportResponseSchema['~standard'] },
})

export const getReportsReportNumberIndexHandler = defineHandler({
  param: { '~standard': type({ report_number: 'string' })['~standard'] },
  response: { '~standard': ReportSchema['~standard'] },
})

export const getResultsResultFileIdIndexHandler = defineHandler({
  param: { '~standard': type({ result_file_id: 'string' })['~standard'] },
  response: { '~standard': ResultResponseSchema['~standard'] },
})

export const postUploadsIndexHandler = defineHandler({
  form: {
    '~standard': type({
      file: type('File').describe(
        'File which should be uploaded. Supported file types are: JPEG and PNG',
      ),
    })['~standard'],
  },
  response: { '~standard': FileResponseSchema['~standard'] },
})
