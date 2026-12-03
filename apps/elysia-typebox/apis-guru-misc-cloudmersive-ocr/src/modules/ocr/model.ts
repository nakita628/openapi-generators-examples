import { t, type UnwrapSchema } from 'elysia'
import { FormDefinitionTemplateSchema } from '../../components/schemas'

export const OcrModel = {
  ImageOcr_ImageLinesWithLocationHeaders: t.Object({
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
  }),
  ImageOcr_ImageLinesWithLocationBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  ImageOcr_ImageWordsWithLocationHeaders: t.Object({
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
  }),
  ImageOcr_ImageWordsWithLocationBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  ImageOcr_PostHeaders: t.Object({
    recognitionmode: t.Optional(t.String()),
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
  }),
  ImageOcr_PostBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  PdfOcr_PdfToLinesWithLocationHeaders: t.Object({
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
  }),
  PdfOcr_PdfToLinesWithLocationBody: t.Form({
    imageFile: t.File({ description: 'PDF file to perform OCR on.' }),
  }),
  PdfOcr_PdfToWordsWithLocationHeaders: t.Object({
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
  }),
  PdfOcr_PdfToWordsWithLocationBody: t.Form({
    imageFile: t.File({ description: 'PDF file to perform OCR on.' }),
  }),
  PdfOcr_PostHeaders: t.Object({
    recognitionmode: t.Optional(t.String()),
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
  }),
  PdfOcr_PostBody: t.Form({ imageFile: t.File({ description: 'PDF file to perform OCR on.' }) }),
  ImageOcr_PhotoRecognizeBusinessCardBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  ImageOcr_PhotoRecognizeFormHeaders: t.Object({
    formtemplatedefinition: t.Optional(FormDefinitionTemplateSchema),
    recognitionmode: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
    diagnostics: t.Optional(t.String()),
    language: t.Optional(t.String()),
  }),
  ImageOcr_PhotoRecognizeFormBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  ImageOcr_PhotoRecognizeFormAdvancedHeaders: t.Object({
    bucketid: t.Optional(t.String()),
    bucketsecretkey: t.Optional(t.String()),
    recognitionmode: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
    diagnostics: t.Optional(t.String()),
  }),
  ImageOcr_PhotoRecognizeFormAdvancedBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  ImageOcr_PhotoRecognizeReceiptHeaders: t.Object({
    recognitionmode: t.Optional(t.String()),
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
  }),
  ImageOcr_PhotoRecognizeReceiptBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  ImageOcr_PhotoWordsWithLocationHeaders: t.Object({
    recognitionmode: t.Optional(t.String()),
    language: t.Optional(t.String()),
    preprocessing: t.Optional(t.String()),
    diagnostics: t.Optional(t.String()),
  }),
  ImageOcr_PhotoWordsWithLocationBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  ImageOcr_PhotoToTextHeaders: t.Object({
    recognitionmode: t.Optional(t.String()),
    language: t.Optional(t.String()),
  }),
  ImageOcr_PhotoToTextBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Preprocessing_BinarizeBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Preprocessing_BinarizeResponse200: t.String({ format: 'byte' }),
  Preprocessing_BinarizeAdvancedBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Preprocessing_BinarizeAdvancedResponse200: t.String({ format: 'byte' }),
  Preprocessing_GetPageAngleBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Preprocessing_UnrotateBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Preprocessing_UnrotateResponse200: t.String({ format: 'byte' }),
  Preprocessing_UnrotateAdvancedBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Preprocessing_UnrotateAdvancedResponse200: t.String({ format: 'byte' }),
  Preprocessing_UnskewBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Preprocessing_UnskewResponse200: t.String({ format: 'byte' }),
  Receipts_PhotoToCSVBody: t.Form({
    imageFile: t.File({
      description:
        'Image file to perform OCR on.  Common file formats such as PNG, JPEG are supported.',
    }),
  }),
  Receipts_PhotoToCSVResponse200: t.Object({}),
} as const

export type OcrModel = { [k in keyof typeof OcrModel]: UnwrapSchema<(typeof OcrModel)[k]> }
