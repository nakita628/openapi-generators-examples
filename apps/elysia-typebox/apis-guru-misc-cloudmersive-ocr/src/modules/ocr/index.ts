import { Elysia } from 'elysia'
import {
  BusinessCardRecognitionResultSchema,
  FieldResultSchema,
  FormDefinitionTemplateSchema,
  FormFieldDefinitionSchema,
  FormRecognitionResultSchema,
  FormTableColumnDefinitionSchema,
  FormTableDefinitionSchema,
  GetPageAngleResultSchema,
  ImageToLinesWithLocationResultSchema,
  ImageToTextResponseSchema,
  ImageToWordsWithLocationResultSchema,
  OcrLineElementSchema,
  OcrPageResultSchema,
  OcrPageResultWithLinesWithLocationSchema,
  OcrPageResultWithWordsWithLocationSchema,
  OcrPhotoTextElementSchema,
  OcrWordElementSchema,
  PdfToLinesWithLocationResultSchema,
  PdfToTextResponseSchema,
  PdfToWordsWithLocationResultSchema,
  PhotoToWordsWithLocationResultSchema,
  PointSchema,
  ReceiptLineItemSchema,
  ReceiptRecognitionResultSchema,
  TableCellResultSchema,
  TableResultSchema,
  TableRowResultSchema,
} from '../../components/schemas'
import { OcrModel } from './model'

export const ocr = new Elysia()
  .model({
    BusinessCardRecognitionResult: BusinessCardRecognitionResultSchema,
    FieldResult: FieldResultSchema,
    FormDefinitionTemplate: FormDefinitionTemplateSchema,
    FormFieldDefinition: FormFieldDefinitionSchema,
    FormRecognitionResult: FormRecognitionResultSchema,
    FormTableColumnDefinition: FormTableColumnDefinitionSchema,
    FormTableDefinition: FormTableDefinitionSchema,
    GetPageAngleResult: GetPageAngleResultSchema,
    ImageToLinesWithLocationResult: ImageToLinesWithLocationResultSchema,
    ImageToTextResponse: ImageToTextResponseSchema,
    ImageToWordsWithLocationResult: ImageToWordsWithLocationResultSchema,
    OcrLineElement: OcrLineElementSchema,
    OcrPageResult: OcrPageResultSchema,
    OcrPageResultWithLinesWithLocation: OcrPageResultWithLinesWithLocationSchema,
    OcrPageResultWithWordsWithLocation: OcrPageResultWithWordsWithLocationSchema,
    OcrPhotoTextElement: OcrPhotoTextElementSchema,
    OcrWordElement: OcrWordElementSchema,
    PdfToLinesWithLocationResult: PdfToLinesWithLocationResultSchema,
    PdfToTextResponse: PdfToTextResponseSchema,
    PdfToWordsWithLocationResult: PdfToWordsWithLocationResultSchema,
    PhotoToWordsWithLocationResult: PhotoToWordsWithLocationResultSchema,
    Point: PointSchema,
    ReceiptLineItem: ReceiptLineItemSchema,
    ReceiptRecognitionResult: ReceiptRecognitionResultSchema,
    TableCellResult: TableCellResultSchema,
    TableResult: TableResultSchema,
    TableRowResult: TableRowResultSchema,
  })
  .post('/ocr/image/to/lines-with-location', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_ImageLinesWithLocationHeaders,
    body: OcrModel.ImageOcr_ImageLinesWithLocationBody,
    response: { 200: 'ImageToLinesWithLocationResult' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Convert a scanned image into words with location',
      description:
        'Converts an uploaded image in common formats such as JPEG, PNG into lines/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_ImageLinesWithLocation',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/image/to/words-with-location', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_ImageWordsWithLocationHeaders,
    body: OcrModel.ImageOcr_ImageWordsWithLocationBody,
    response: { 200: 'ImageToWordsWithLocationResult' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Convert a scanned image into words with location',
      description:
        'Converts an uploaded image in common formats such as JPEG, PNG into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_ImageWordsWithLocation',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/image/toText', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_PostHeaders,
    body: OcrModel.ImageOcr_PostBody,
    response: { 200: 'ImageToTextResponse' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Convert a scanned image into text',
      description:
        'Converts an uploaded image in common formats such as JPEG, PNG into text via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_Post',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/pdf/to/lines-with-location', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.PdfOcr_PdfToLinesWithLocationHeaders,
    body: OcrModel.PdfOcr_PdfToLinesWithLocationBody,
    response: { 200: 'PdfToLinesWithLocationResult' },
    detail: {
      tags: ['PdfOcr'],
      summary: 'Convert a PDF into text lines with location',
      description:
        'Converts a PDF into lines/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.',
      operationId: 'PdfOcr_PdfToLinesWithLocation',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/pdf/to/words-with-location', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.PdfOcr_PdfToWordsWithLocationHeaders,
    body: OcrModel.PdfOcr_PdfToWordsWithLocationBody,
    response: { 200: 'PdfToWordsWithLocationResult' },
    detail: {
      tags: ['PdfOcr'],
      summary: 'Convert a PDF into words with location',
      description:
        'Converts a PDF into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on scanned documents.  If you want to OCR photos (e.g. taken with a smart phone camera), be sure to use the photo/toText API instead, as it is designed to unskew the image first.',
      operationId: 'PdfOcr_PdfToWordsWithLocation',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/pdf/toText', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.PdfOcr_PostHeaders,
    body: OcrModel.PdfOcr_PostBody,
    response: { 200: 'PdfToTextResponse' },
    detail: {
      tags: ['PdfOcr'],
      summary: 'Converts an uploaded PDF file into text via Optical Character Recognition.',
      operationId: 'PdfOcr_Post',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/photo/recognize/business-card', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.ImageOcr_PhotoRecognizeBusinessCardBody,
    response: { 200: 'BusinessCardRecognitionResult' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Recognize a photo of a business card, extract key business information',
      description:
        'Analyzes a photograph of a business card as input, and outputs key business information such as the name of the person, name of the business, the address of the business, the phone number, the email address and more.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeBusinessCard',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/photo/recognize/form', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_PhotoRecognizeFormHeaders,
    body: OcrModel.ImageOcr_PhotoRecognizeFormBody,
    response: { 200: 'FormRecognitionResult' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Recognize a photo of a form, extract key fields and business information',
      description:
        'Analyzes a photograph of a form as input, and outputs key business fields and information.  Customzie data to be extracted by defining fields for the form.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeForm',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/photo/recognize/form/advanced', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_PhotoRecognizeFormAdvancedHeaders,
    body: OcrModel.ImageOcr_PhotoRecognizeFormAdvancedBody,
    response: { 200: 'FormRecognitionResult' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Recognize a photo of a form, extract key fields using stored templates',
      description:
        'Analyzes a photograph of a form as input, and outputs key business fields and information.  Customzie data to be extracted by defining fields for the form.  Uses template definitions stored in Cloudmersive Configuration; to configure stored templates in a configuration bucket, log into Cloudmersive Management Portal and navigate to Settings &gt; API Configuration &gt; Create Bucket.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeFormAdvanced',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/photo/recognize/receipt', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_PhotoRecognizeReceiptHeaders,
    body: OcrModel.ImageOcr_PhotoRecognizeReceiptBody,
    response: { 200: 'ReceiptRecognitionResult' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Recognize a photo of a receipt, extract key business information',
      description:
        'Analyzes a photograph of a receipt as input, and outputs key business information such as the name of the business, the address of the business, the phone number of the business, the total of the receipt, the date of the receipt, and more.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoRecognizeReceipt',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/photo/to/words-with-location', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_PhotoWordsWithLocationHeaders,
    body: OcrModel.ImageOcr_PhotoWordsWithLocationBody,
    response: { 200: 'PhotoToWordsWithLocationResult' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Convert a photo of a document or receipt into words with location',
      description:
        'Converts a photo of a document or receipt in common formats such as JPEG, PNG into words/text with location information and other metdata via Optical Character Recognition.  This API is intended to be run on photographs of documents.  If you want to OCR scanned documents (e.g. taken with a scanner), be sure to use the image/toText API instead, as it is designed for that use case.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoWordsWithLocation',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/photo/toText', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcrModel.ImageOcr_PhotoToTextHeaders,
    body: OcrModel.ImageOcr_PhotoToTextBody,
    response: { 200: 'ImageToTextResponse' },
    detail: {
      tags: ['ImageOcr'],
      summary: 'Convert a photo of a document into text',
      description:
        'Converts an uploaded photo of a document in common formats such as JPEG, PNG into text via Optical Character Recognition.  This API is intended to be run on photos of documents, e.g. taken with a smartphone and supports cases where other content, such as a desk, are in the frame and the camera is crooked.  If you want to OCR a scanned image, use the image/toText API call instead as it is designed for scanned images.  Note: for free tier API keys, it is required to add a credit card to your account for security reasons, to use the free tier key with this API.',
      operationId: 'ImageOcr_PhotoToText',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/preprocessing/image/binarize', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.Preprocessing_BinarizeBody,
    response: { 200: OcrModel.Preprocessing_BinarizeResponse200 },
    detail: {
      tags: ['Preprocessing'],
      summary: 'Convert an image of text into a binarized (light and dark) view',
      description:
        'Perform an adaptive binarization algorithm on the input image to prepare it for further OCR operations.',
      operationId: 'Preprocessing_Binarize',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/preprocessing/image/binarize/advanced', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.Preprocessing_BinarizeAdvancedBody,
    response: { 200: OcrModel.Preprocessing_BinarizeAdvancedResponse200 },
    detail: {
      tags: ['Preprocessing'],
      summary: 'Convert an image of text into a binary (light and dark) view with ML',
      description:
        'Perform an advanced adaptive, Deep Learning-based binarization algorithm on the input image to prepare it for further OCR operations.  Provides enhanced accuracy than adaptive binarization.  Image will be upsampled to 300 DPI if it has a DPI below 300.',
      operationId: 'Preprocessing_BinarizeAdvanced',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/preprocessing/image/get-page-angle', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.Preprocessing_GetPageAngleBody,
    response: { 200: 'GetPageAngleResult' },
    detail: {
      tags: ['Preprocessing'],
      summary: 'Get the angle of the page / document / receipt',
      description:
        'Analyzes a photo or image of a document and identifies the rotation angle of the page.',
      operationId: 'Preprocessing_GetPageAngle',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/preprocessing/image/unrotate', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.Preprocessing_UnrotateBody,
    response: { 200: OcrModel.Preprocessing_UnrotateResponse200 },
    detail: {
      tags: ['Preprocessing'],
      summary: 'Detect and unrotate a document image',
      description:
        'Detect and unrotate an image of a document (e.g. that was scanned at an angle).  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
      operationId: 'Preprocessing_Unrotate',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/preprocessing/image/unrotate/advanced', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.Preprocessing_UnrotateAdvancedBody,
    response: { 200: OcrModel.Preprocessing_UnrotateAdvancedResponse200 },
    detail: {
      tags: ['Preprocessing'],
      summary: 'Detect and unrotate a document image (advanced)',
      description:
        'Detect and unrotate an image of a document (e.g. that was scanned at an angle) using deep learning.  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
      operationId: 'Preprocessing_UnrotateAdvanced',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/preprocessing/image/unskew', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.Preprocessing_UnskewBody,
    response: { 200: OcrModel.Preprocessing_UnskewResponse200 },
    detail: {
      tags: ['Preprocessing'],
      summary: 'Detect and unskew a photo of a document',
      description:
        'Detect and unskew a photo of a document (e.g. taken on a cell phone) into a perfectly square image.  Great for document scanning applications; once unskewed, this image is perfect for converting to PDF using the Convert API or optical character recognition using the OCR API.',
      operationId: 'Preprocessing_Unskew',
      security: [{ Apikey: [] }],
    },
  })
  .post('/ocr/receipts/photo/to/csv', ({ body }) => { throw new Error('Not implemented') }, {
    body: OcrModel.Receipts_PhotoToCSVBody,
    response: { 200: OcrModel.Receipts_PhotoToCSVResponse200 },
    detail: {
      tags: ['Receipts'],
      summary:
        'Convert a photo of a receipt into a CSV file containing structured information from the receipt',
      description:
        'Leverage Deep Learning to automatically turn a photo of a receipt into a CSV file containing the structured information from the receipt.',
      operationId: 'Receipts_PhotoToCSV',
      security: [{ Apikey: [] }],
    },
  })
