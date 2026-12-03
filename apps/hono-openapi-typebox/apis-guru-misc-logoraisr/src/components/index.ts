import { Type, type Static } from 'typebox'

export const ColorSchema = Type.Object(
  {
    blue: Type.Optional(Type.Integer({ description: 'RGB-Blue color value' })),
    green: Type.Optional(Type.Integer({ description: 'RGB-Green color value.' })),
    hex: Type.Optional(Type.String({ minLength: 1, description: 'Hex-label of this color.' })),
    number_of_pixel: Type.Optional(
      Type.Integer({ description: 'Number of pixels that holds this color.' }),
    ),
    percentage: Type.Optional(
      Type.String({ description: 'Percentage of pixels that holds this color.' }),
    ),
    red: Type.Optional(Type.Integer({ description: 'RGB-Red color value.' })),
  },
  { ref: 'Color' },
)

export type Color = Static<typeof ColorSchema>

export const FileResponseSchema = Type.Object(
  {
    file_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Returns the file_id. To apply processes to the uploaded file, this file_id must be referenced in the API-calls.',
      }),
    ),
  },
  { ref: 'FileResponse' },
)

export type FileResponse = Static<typeof FileResponseSchema>

export const PreviewResponseSchema = Type.Object(
  {
    preview_img_url: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Url from which the preview file can be downloaded.',
      }),
    ),
  },
  { ref: 'PreviewResponse' },
)

export type PreviewResponse = Static<typeof PreviewResponseSchema>

export const ProcessSchema = Type.Object(
  {
    crop: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          'Crops the image according to the specified mechanism. If you specify the size "WidthexHeight", the image will be cropped centered. If coordinates "x1,y1,x2,y2" are given, the image is cropped according to the coordinates. The image will be cropped to the size of the stories if "faces" are specified as. Example Centered: "crop": "200x300". Example Region: "crop": "200,300,150,300". Example Faces: "crop": "faces".',
      }),
    ),
    flip: Type.Optional(
      Type.Boolean({
        description:
          'Flips the image around the horizontal axis, from top to bottom. Example: "flip": true',
      }),
    ),
    mirror: Type.Optional(
      Type.Boolean({
        description:
          'Mirrors the image around the vertical axis, i.e. from right to left. Example: "mirror": true',
      }),
    ),
    processing_algorithm: Type.String({
      minLength: 1,
      description:
        'Schlüssel welcher Verarbeitungs-Algorithmus angewendet wird. Zur Auswahl stehen "logo-to-vector", "logo-super-resolution", "logo-segmentation" und "image-processing".',
    }),
    resize: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 255,
        description:
          'Changes the size of the image according to the specified size. Example: "resize": "200x300".',
      }),
    ),
    rotate: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 360,
        description:
          'Rotates the image around the center according to the specified degree. Example: "rotate": 90',
      }),
    ),
  },
  { ref: 'Process' },
)

export type Process = Static<typeof ProcessSchema>

export const ProjectSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'The Date when the project was created.' }),
    ),
    file_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Id of the file on which the process was applied.',
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Id of the created project.' })),
    paypal_payment_id: Type.Optional(
      Type.String({ minLength: 1, description: 'Id of the paypal payment.' }),
    ),
    process: Type.Optional(ProcessSchema),
    process_id: Type.String({
      minLength: 1,
      description: 'Process which should applied. Processes are "color-classification".',
    }),
    project_number: Type.Optional(Type.Integer({ description: 'Number of the created project.' })),
    project_title: Type.Optional(
      Type.String({ minLength: 1, description: 'Name of the project with which it was saved.' }),
    ),
    result_file_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Id of the result file which the process created.',
      }),
    ),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectRequestSchema = Type.Object(
  {
    file_id: Type.String({
      format: 'uuid',
      description: 'Id of the file on which the process is to be applied.',
    }),
    process: Type.Optional(ProcessSchema),
    project_title: Type.String({
      minLength: 1,
      description: 'Name of the project with which it is saved.',
    }),
  },
  { ref: 'ProjectRequest' },
)

export type ProjectRequest = Static<typeof ProjectRequestSchema>

export const ProjectResponseSchema = Type.Object(
  {
    project_id: Type.Optional(Type.Integer({ description: 'Id of the created project.' })),
    project_number: Type.Optional(Type.Integer({ description: 'Number of the created project.' })),
    result_file_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Id of the result_file. This id must be specified to create the result_file_url.',
      }),
    ),
  },
  { ref: 'ProjectResponse' },
)

export type ProjectResponse = Static<typeof ProjectResponseSchema>

export const ResultSchema = Type.Object(
  {
    colors: Type.Optional(Type.Array(ColorSchema)),
    height: Type.Optional(Type.Integer({ description: 'Height of image.' })),
    number_of_pixel_in_image: Type.Optional(
      Type.Integer({ description: 'Number of pixel in image.' }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Width of image.' })),
  },
  { ref: 'Result' },
)

export type Result = Static<typeof ResultSchema>

export const ReportSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'The Date when the report was created.' }),
    ),
    file_id: Type.String({
      format: 'uuid',
      description: 'Id of the file on which the report was applied.',
    }),
    process_id: Type.Integer({
      description:
        'Process_id of the process which was applied. Processes are "color-classification".',
    }),
    report_number: Type.Integer({ description: 'Number of the created report.' }),
    result: Type.Optional(ResultSchema),
    result_id: Type.Integer({ description: 'Result_id of the result which was created.' }),
  },
  { ref: 'Report' },
)

export type Report = Static<typeof ReportSchema>

export const ReportRequestSchema = Type.Object(
  {
    file_id: Type.String({
      format: 'uuid',
      description: 'Id of the file on which the process is to be applied.',
    }),
    process: Type.String({
      minLength: 1,
      description: 'Process which should applied. Processes are "color-classification".',
    }),
  },
  { ref: 'ReportRequest' },
)

export type ReportRequest = Static<typeof ReportRequestSchema>

export const ReportResponseSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'The Date when the project was created.' }),
    ),
    file_id: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Id of the file on which the process was applied.',
      }),
    ),
    processing_algorithm: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Process which was applied. Processes are "color-classification".',
      }),
    ),
    report_number: Type.Optional(
      Type.Integer({ description: 'Number of the report which was created.' }),
    ),
    result: Type.Optional(ResultSchema),
  },
  { ref: 'ReportResponse' },
)

export type ReportResponse = Static<typeof ReportResponseSchema>

export const ResultResponseSchema = Type.Object(
  {
    result_file_url: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Url from which the result file can be downloaded.',
      }),
    ),
  },
  { ref: 'ResultResponse' },
)

export type ResultResponse = Static<typeof ResultResponseSchema>

export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
