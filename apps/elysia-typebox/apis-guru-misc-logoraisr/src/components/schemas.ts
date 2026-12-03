import { t } from 'elysia'

export const ColorSchema = t.Object({
  blue: t.Optional(
    t.Integer({ maximum: 9007199254740991, title: 'Blue', description: 'RGB-Blue color value' }),
  ),
  green: t.Optional(
    t.Integer({ maximum: 9007199254740991, title: 'Green', description: 'RGB-Green color value.' }),
  ),
  hex: t.Optional(
    t.String({ minLength: 1, title: 'Hex', description: 'Hex-label of this color.' }),
  ),
  number_of_pixel: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Number of pixel',
      description: 'Number of pixels that holds this color.',
    }),
  ),
  percentage: t.Optional(
    t.String({ title: 'Percentage', description: 'Percentage of pixels that holds this color.' }),
  ),
  red: t.Optional(
    t.Integer({ maximum: 9007199254740991, title: 'Red', description: 'RGB-Red color value.' }),
  ),
})

export const FileResponseSchema = t.Object({
  file_id: t.Optional(
    t.String({
      format: 'uuid',
      title: 'File id',
      description:
        'Returns the file_id. To apply processes to the uploaded file, this file_id must be referenced in the API-calls.',
    }),
  ),
})

export const PreviewResponseSchema = t.Object({
  preview_img_url: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Preview img url',
      description: 'Url from which the preview file can be downloaded.',
    }),
  ),
})

export const ProcessSchema = t.Object({
  crop: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      title: 'Crop',
      description:
        'Crops the image according to the specified mechanism. If you specify the size "WidthexHeight", the image will be cropped centered. If coordinates "x1,y1,x2,y2" are given, the image is cropped according to the coordinates. The image will be cropped to the size of the stories if "faces" are specified as. Example Centered: "crop": "200x300". Example Region: "crop": "200,300,150,300". Example Faces: "crop": "faces".',
    }),
  ),
  flip: t.Optional(
    t.Boolean({
      title: 'Flip',
      description:
        'Flips the image around the horizontal axis, from top to bottom. Example: "flip": true',
    }),
  ),
  mirror: t.Optional(
    t.Boolean({
      title: 'Mirror',
      description:
        'Mirrors the image around the vertical axis, i.e. from right to left. Example: "mirror": true',
    }),
  ),
  processing_algorithm: t.String({
    minLength: 1,
    title: 'Processing algorithm',
    description:
      'Schlüssel welcher Verarbeitungs-Algorithmus angewendet wird. Zur Auswahl stehen "logo-to-vector", "logo-super-resolution", "logo-segmentation" und "image-processing".',
  }),
  resize: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 255,
      title: 'Resize',
      description:
        'Changes the size of the image according to the specified size. Example: "resize": "200x300".',
    }),
  ),
  rotate: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 360,
      title: 'Rotate',
      description:
        'Rotates the image around the center according to the specified degree. Example: "rotate": 90',
    }),
  ),
})

export const ProjectSchema = t.Object({
  created: t.Optional(
    t.Date({ title: 'Created', description: 'The Date when the project was created.' }),
  ),
  file_id: t.Optional(
    t.String({
      format: 'uuid',
      title: 'File id',
      description: 'Id of the file on which the process was applied.',
    }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Id',
      description: 'Id of the created project.',
    }),
  ),
  paypal_payment_id: t.Optional(
    t.String({
      minLength: 1,
      title: 'Paypal payment id',
      description: 'Id of the paypal payment.',
    }),
  ),
  process: t.Optional(ProcessSchema),
  process_id: t.String({
    minLength: 1,
    title: 'Process id',
    description: 'Process which should applied. Processes are "color-classification".',
  }),
  project_number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Project number',
      description: 'Number of the created project.',
    }),
  ),
  project_title: t.Optional(
    t.String({
      minLength: 1,
      title: 'Project title',
      description: 'Name of the project with which it was saved.',
    }),
  ),
  result_file_id: t.Optional(
    t.String({
      format: 'uuid',
      title: 'Result file id',
      description: 'Id of the result file which the process created.',
    }),
  ),
})

export const ProjectRequestSchema = t.Object({
  file_id: t.String({
    format: 'uuid',
    title: 'File id',
    description: 'Id of the file on which the process is to be applied.',
  }),
  process: t.Optional(ProcessSchema),
  project_title: t.String({
    minLength: 1,
    title: 'Project title',
    description: 'Name of the project with which it is saved.',
  }),
})

export const ProjectResponseSchema = t.Object({
  project_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Project id',
      description: 'Id of the created project.',
    }),
  ),
  project_number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Project number',
      description: 'Number of the created project.',
    }),
  ),
  result_file_id: t.Optional(
    t.String({
      format: 'uuid',
      title: 'Result file id',
      description:
        'Id of the result_file. This id must be specified to create the result_file_url.',
    }),
  ),
})

export const ResultSchema = t.Object(
  {
    colors: t.Optional(t.Array(ColorSchema)),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Height', description: 'Height of image.' }),
    ),
    number_of_pixel_in_image: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Number of pixel in image',
        description: 'Number of pixel in image.',
      }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, title: 'Width', description: 'Width of image.' }),
    ),
  },
  { title: 'Result' },
)

export const ReportSchema = t.Object({
  created: t.Optional(
    t.Date({ title: 'Created', description: 'The Date when the report was created.' }),
  ),
  file_id: t.String({
    format: 'uuid',
    title: 'File id',
    description: 'Id of the file on which the report was applied.',
  }),
  process_id: t.Integer({
    maximum: 9007199254740991,
    title: 'Process id',
    description:
      'Process_id of the process which was applied. Processes are "color-classification".',
  }),
  report_number: t.Integer({
    maximum: 9007199254740991,
    title: 'Report number',
    description: 'Number of the created report.',
  }),
  result: t.Optional(ResultSchema),
  result_id: t.Integer({
    maximum: 9007199254740991,
    title: 'Result id',
    description: 'Result_id of the result which was created.',
  }),
})

export const ReportRequestSchema = t.Object({
  file_id: t.String({
    format: 'uuid',
    title: 'File id',
    description: 'Id of the file on which the process is to be applied.',
  }),
  process: t.String({
    minLength: 1,
    title: 'Process',
    description: 'Process which should applied. Processes are "color-classification".',
  }),
})

export const ReportResponseSchema = t.Object({
  created: t.Optional(
    t.Date({ title: 'Created', description: 'The Date when the project was created.' }),
  ),
  file_id: t.Optional(
    t.String({
      minLength: 1,
      title: 'File id',
      description: 'Id of the file on which the process was applied.',
    }),
  ),
  processing_algorithm: t.Optional(
    t.String({
      minLength: 1,
      title: 'Processing algorithm',
      description: 'Process which was applied. Processes are "color-classification".',
    }),
  ),
  report_number: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      title: 'Report number',
      description: 'Number of the report which was created.',
    }),
  ),
  result: t.Optional(ResultSchema),
})

export const ResultResponseSchema = t.Object({
  result_file_url: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 256,
      title: 'Result file url',
      description: 'Url from which the result file can be downloaded.',
    }),
  ),
})
