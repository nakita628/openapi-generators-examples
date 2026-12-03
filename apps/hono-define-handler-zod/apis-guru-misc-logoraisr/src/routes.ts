import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ColorSchema = z.object({
  blue: z.int().meta({ description: 'RGB-Blue color value' }).exactOptional(),
  green: z.int().meta({ description: 'RGB-Green color value.' }).exactOptional(),
  hex: z.string().min(1).meta({ description: 'Hex-label of this color.' }).exactOptional(),
  number_of_pixel: z
    .int()
    .meta({ description: 'Number of pixels that holds this color.' })
    .exactOptional(),
  percentage: z
    .string()
    .meta({ description: 'Percentage of pixels that holds this color.' })
    .exactOptional(),
  red: z.int().meta({ description: 'RGB-Red color value.' }).exactOptional(),
})

export type Color = z.infer<typeof ColorSchema>

export const FileResponseSchema = z.object({
  file_id: z
    .uuid()
    .meta({
      description:
        'Returns the file_id. To apply processes to the uploaded file, this file_id must be referenced in the API-calls.',
    })
    .exactOptional(),
})

export type FileResponse = z.infer<typeof FileResponseSchema>

export const PreviewResponseSchema = z.object({
  preview_img_url: z
    .string()
    .min(1)
    .max(256)
    .meta({ description: 'Url from which the preview file can be downloaded.' })
    .exactOptional(),
})

export type PreviewResponse = z.infer<typeof PreviewResponseSchema>

export const ProcessSchema = z.object({
  crop: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        'Crops the image according to the specified mechanism. If you specify the size "WidthexHeight", the image will be cropped centered. If coordinates "x1,y1,x2,y2" are given, the image is cropped according to the coordinates. The image will be cropped to the size of the stories if "faces" are specified as. Example Centered: "crop": "200x300". Example Region: "crop": "200,300,150,300". Example Faces: "crop": "faces".',
    })
    .exactOptional(),
  flip: z
    .boolean()
    .meta({
      description:
        'Flips the image around the horizontal axis, from top to bottom. Example: "flip": true',
    })
    .exactOptional(),
  mirror: z
    .boolean()
    .meta({
      description:
        'Mirrors the image around the vertical axis, i.e. from right to left. Example: "mirror": true',
    })
    .exactOptional(),
  processing_algorithm: z
    .string()
    .min(1)
    .meta({
      description:
        'Schlüssel welcher Verarbeitungs-Algorithmus angewendet wird. Zur Auswahl stehen "logo-to-vector", "logo-super-resolution", "logo-segmentation" und "image-processing".',
    }),
  resize: z
    .string()
    .min(1)
    .max(255)
    .meta({
      description:
        'Changes the size of the image according to the specified size. Example: "resize": "200x300".',
    })
    .exactOptional(),
  rotate: z
    .int()
    .min(0)
    .max(360)
    .meta({
      description:
        'Rotates the image around the center according to the specified degree. Example: "rotate": 90',
    })
    .exactOptional(),
})

export type Process = z.infer<typeof ProcessSchema>

export const ProjectSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The Date when the project was created.' })
    .exactOptional(),
  file_id: z
    .uuid()
    .meta({ description: 'Id of the file on which the process was applied.' })
    .exactOptional(),
  id: z.int().meta({ description: 'Id of the created project.' }).exactOptional(),
  paypal_payment_id: z
    .string()
    .min(1)
    .meta({ description: 'Id of the paypal payment.' })
    .exactOptional(),
  process: ProcessSchema.exactOptional(),
  process_id: z
    .string()
    .min(1)
    .meta({ description: 'Process which should applied. Processes are "color-classification".' }),
  project_number: z.int().meta({ description: 'Number of the created project.' }).exactOptional(),
  project_title: z
    .string()
    .min(1)
    .meta({ description: 'Name of the project with which it was saved.' })
    .exactOptional(),
  result_file_id: z
    .uuid()
    .meta({ description: 'Id of the result file which the process created.' })
    .exactOptional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const ProjectRequestSchema = z.object({
  file_id: z.uuid().meta({ description: 'Id of the file on which the process is to be applied.' }),
  process: ProcessSchema.exactOptional(),
  project_title: z
    .string()
    .min(1)
    .meta({ description: 'Name of the project with which it is saved.' }),
})

export type ProjectRequest = z.infer<typeof ProjectRequestSchema>

export const ProjectResponseSchema = z.object({
  project_id: z.int().meta({ description: 'Id of the created project.' }).exactOptional(),
  project_number: z.int().meta({ description: 'Number of the created project.' }).exactOptional(),
  result_file_id: z
    .uuid()
    .meta({
      description:
        'Id of the result_file. This id must be specified to create the result_file_url.',
    })
    .exactOptional(),
})

export type ProjectResponse = z.infer<typeof ProjectResponseSchema>

export const ResultSchema = z.object({
  colors: z.array(ColorSchema).exactOptional(),
  height: z.int().meta({ description: 'Height of image.' }).exactOptional(),
  number_of_pixel_in_image: z
    .int()
    .meta({ description: 'Number of pixel in image.' })
    .exactOptional(),
  width: z.int().meta({ description: 'Width of image.' }).exactOptional(),
})

export type Result = z.infer<typeof ResultSchema>

export const ReportSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The Date when the report was created.' })
    .exactOptional(),
  file_id: z.uuid().meta({ description: 'Id of the file on which the report was applied.' }),
  process_id: z
    .int()
    .meta({
      description:
        'Process_id of the process which was applied. Processes are "color-classification".',
    }),
  report_number: z.int().meta({ description: 'Number of the created report.' }),
  result: ResultSchema.exactOptional(),
  result_id: z.int().meta({ description: 'Result_id of the result which was created.' }),
})

export type Report = z.infer<typeof ReportSchema>

export const ReportRequestSchema = z.object({
  file_id: z.uuid().meta({ description: 'Id of the file on which the process is to be applied.' }),
  process: z
    .string()
    .min(1)
    .meta({ description: 'Process which should applied. Processes are "color-classification".' }),
})

export type ReportRequest = z.infer<typeof ReportRequestSchema>

export const ReportResponseSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The Date when the project was created.' })
    .exactOptional(),
  file_id: z
    .string()
    .min(1)
    .meta({ description: 'Id of the file on which the process was applied.' })
    .exactOptional(),
  processing_algorithm: z
    .string()
    .min(1)
    .meta({ description: 'Process which was applied. Processes are "color-classification".' })
    .exactOptional(),
  report_number: z
    .int()
    .meta({ description: 'Number of the report which was created.' })
    .exactOptional(),
  result: ResultSchema.exactOptional(),
})

export type ReportResponse = z.infer<typeof ReportResponseSchema>

export const ResultResponseSchema = z.object({
  result_file_url: z
    .string()
    .min(1)
    .max(256)
    .meta({ description: 'Url from which the result file can be downloaded.' })
    .exactOptional(),
})

export type ResultResponse = z.infer<typeof ResultResponseSchema>

export const TokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const getPreviewsFileIdIndexHandler = defineHandler({
  param: z.object({ file_id: z.string() }),
  response: PreviewResponseSchema,
})

export const getProcessesIndexHandler = defineHandler({ response: ProcessSchema })

export const getProjectsIndexHandler = defineHandler({ response: ProjectSchema })

export const postProjectsIndexHandler = defineHandler({
  json: ProjectRequestSchema,
  response: ProjectResponseSchema,
})

export const getProjectsProjectNumberIndexHandler = defineHandler({
  param: z.object({ project_number: z.string() }),
  response: ProjectSchema,
})

export const getReportsIndexHandler = defineHandler({ response: ReportSchema })

export const postReportsIndexHandler = defineHandler({
  json: ReportRequestSchema,
  response: ReportResponseSchema,
})

export const getReportsReportNumberIndexHandler = defineHandler({
  param: z.object({ report_number: z.string() }),
  response: ReportSchema,
})

export const getResultsResultFileIdIndexHandler = defineHandler({
  param: z.object({ result_file_id: z.string() }),
  response: ResultResponseSchema,
})

export const postUploadsIndexHandler = defineHandler({
  form: z.object({
    file: z
      .file()
      .meta({
        description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
      }),
  }),
  response: FileResponseSchema,
})
