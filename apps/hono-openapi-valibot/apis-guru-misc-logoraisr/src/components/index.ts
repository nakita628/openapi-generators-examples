import * as v from 'valibot'

export const ColorSchema = v.pipe(
  v.partial(
    v.object({
      blue: v.pipe(v.pipe(v.number(), v.integer()), v.description('RGB-Blue color value')),
      green: v.pipe(v.pipe(v.number(), v.integer()), v.description('RGB-Green color value.')),
      hex: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Hex-label of this color.'),
      ),
      number_of_pixel: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of pixels that holds this color.'),
      ),
      percentage: v.pipe(v.string(), v.description('Percentage of pixels that holds this color.')),
      red: v.pipe(v.pipe(v.number(), v.integer()), v.description('RGB-Red color value.')),
    }),
  ),
  v.metadata({ ref: 'Color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const FileResponseSchema = v.pipe(
  v.partial(
    v.object({
      file_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Returns the file_id. To apply processes to the uploaded file, this file_id must be referenced in the API-calls.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'FileResponse' }),
)

export type FileResponse = v.InferOutput<typeof FileResponseSchema>

export const PreviewResponseSchema = v.pipe(
  v.partial(
    v.object({
      preview_img_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Url from which the preview file can be downloaded.'),
      ),
    }),
  ),
  v.metadata({ ref: 'PreviewResponse' }),
)

export type PreviewResponse = v.InferOutput<typeof PreviewResponseSchema>

export const ProcessSchema = v.pipe(
  v.object({
    crop: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'Crops the image according to the specified mechanism. If you specify the size "WidthexHeight", the image will be cropped centered. If coordinates "x1,y1,x2,y2" are given, the image is cropped according to the coordinates. The image will be cropped to the size of the stories if "faces" are specified as. Example Centered: "crop": "200x300". Example Region: "crop": "200,300,150,300". Example Faces: "crop": "faces".',
        ),
      ),
    ),
    flip: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Flips the image around the horizontal axis, from top to bottom. Example: "flip": true',
        ),
      ),
    ),
    mirror: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Mirrors the image around the vertical axis, i.e. from right to left. Example: "mirror": true',
        ),
      ),
    ),
    processing_algorithm: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Schlüssel welcher Verarbeitungs-Algorithmus angewendet wird. Zur Auswahl stehen "logo-to-vector", "logo-super-resolution", "logo-segmentation" und "image-processing".',
      ),
    ),
    resize: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'Changes the size of the image according to the specified size. Example: "resize": "200x300".',
        ),
      ),
    ),
    rotate: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(360)),
        v.description(
          'Rotates the image around the center according to the specified degree. Example: "rotate": 90',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Process' }),
)

export type Process = v.InferOutput<typeof ProcessSchema>

export const ProjectSchema = v.pipe(
  v.object({
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The Date when the project was created.'),
      ),
    ),
    file_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the file on which the process was applied.'),
      ),
    ),
    id: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the created project.')),
    ),
    paypal_payment_id: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Id of the paypal payment.')),
    ),
    process: v.optional(ProcessSchema),
    process_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Process which should applied. Processes are "color-classification".'),
    ),
    project_number: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of the created project.')),
    ),
    project_title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Name of the project with which it was saved.'),
      ),
    ),
    result_file_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Id of the result file which the process created.'),
      ),
    ),
  }),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectRequestSchema = v.pipe(
  v.object({
    file_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Id of the file on which the process is to be applied.'),
    ),
    process: v.optional(ProcessSchema),
    project_title: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Name of the project with which it is saved.'),
    ),
  }),
  v.metadata({ ref: 'ProjectRequest' }),
)

export type ProjectRequest = v.InferOutput<typeof ProjectRequestSchema>

export const ProjectResponseSchema = v.pipe(
  v.partial(
    v.object({
      project_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the created project.'),
      ),
      project_number: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of the created project.'),
      ),
      result_file_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Id of the result_file. This id must be specified to create the result_file_url.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ProjectResponse' }),
)

export type ProjectResponse = v.InferOutput<typeof ProjectResponseSchema>

export const ResultSchema = v.pipe(
  v.partial(
    v.object({
      colors: v.array(ColorSchema),
      height: v.pipe(v.pipe(v.number(), v.integer()), v.description('Height of image.')),
      number_of_pixel_in_image: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of pixel in image.'),
      ),
      width: v.pipe(v.pipe(v.number(), v.integer()), v.description('Width of image.')),
    }),
  ),
  v.metadata({ ref: 'Result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const ReportSchema = v.pipe(
  v.object({
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The Date when the report was created.'),
      ),
    ),
    file_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Id of the file on which the report was applied.'),
    ),
    process_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Process_id of the process which was applied. Processes are "color-classification".',
      ),
    ),
    report_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of the created report.'),
    ),
    result: v.optional(ResultSchema),
    result_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Result_id of the result which was created.'),
    ),
  }),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ReportRequestSchema = v.pipe(
  v.object({
    file_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Id of the file on which the process is to be applied.'),
    ),
    process: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Process which should applied. Processes are "color-classification".'),
    ),
  }),
  v.metadata({ ref: 'ReportRequest' }),
)

export type ReportRequest = v.InferOutput<typeof ReportRequestSchema>

export const ReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The Date when the project was created.'),
      ),
      file_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Id of the file on which the process was applied.'),
      ),
      processing_algorithm: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Process which was applied. Processes are "color-classification".'),
      ),
      report_number: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of the report which was created.'),
      ),
      result: ResultSchema,
    }),
  ),
  v.metadata({ ref: 'ReportResponse' }),
)

export type ReportResponse = v.InferOutput<typeof ReportResponseSchema>

export const ResultResponseSchema = v.pipe(
  v.partial(
    v.object({
      result_file_url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Url from which the result file can be downloaded.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ResultResponse' }),
)

export type ResultResponse = v.InferOutput<typeof ResultResponseSchema>

export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
