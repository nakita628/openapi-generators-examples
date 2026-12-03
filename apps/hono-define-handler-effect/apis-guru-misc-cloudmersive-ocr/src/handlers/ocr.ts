import { Hono } from 'hono'
import {
  postOcrImageToLinesWithLocationHandler,
  postOcrImageToWordsWithLocationHandler,
  postOcrImageToTextHandler,
  postOcrPdfToLinesWithLocationHandler,
  postOcrPdfToWordsWithLocationHandler,
  postOcrPdfToTextHandler,
  postOcrPhotoRecognizeBusinessCardHandler,
  postOcrPhotoRecognizeFormHandler,
  postOcrPhotoRecognizeFormAdvancedHandler,
  postOcrPhotoRecognizeReceiptHandler,
  postOcrPhotoToWordsWithLocationHandler,
  postOcrPhotoToTextHandler,
  postOcrPreprocessingImageBinarizeHandler,
  postOcrPreprocessingImageBinarizeAdvancedHandler,
  postOcrPreprocessingImageGetPageAngleHandler,
  postOcrPreprocessingImageUnrotateHandler,
  postOcrPreprocessingImageUnrotateAdvancedHandler,
  postOcrPreprocessingImageUnskewHandler,
  postOcrReceiptsPhotoToCsvHandler,
} from '../routes'

export const ocrHandler = new Hono()
  .post(
    '/ocr/image/to/lines-with-location',
    postOcrImageToLinesWithLocationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/image/to/words-with-location',
    postOcrImageToWordsWithLocationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/image/toText',
    postOcrImageToTextHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/pdf/to/lines-with-location',
    postOcrPdfToLinesWithLocationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/pdf/to/words-with-location',
    postOcrPdfToWordsWithLocationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/pdf/toText',
    postOcrPdfToTextHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/photo/recognize/business-card',
    postOcrPhotoRecognizeBusinessCardHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/photo/recognize/form',
    postOcrPhotoRecognizeFormHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/photo/recognize/form/advanced',
    postOcrPhotoRecognizeFormAdvancedHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/photo/recognize/receipt',
    postOcrPhotoRecognizeReceiptHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/photo/to/words-with-location',
    postOcrPhotoToWordsWithLocationHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/photo/toText',
    postOcrPhotoToTextHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/preprocessing/image/binarize',
    postOcrPreprocessingImageBinarizeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/preprocessing/image/binarize/advanced',
    postOcrPreprocessingImageBinarizeAdvancedHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/preprocessing/image/get-page-angle',
    postOcrPreprocessingImageGetPageAngleHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/preprocessing/image/unrotate',
    postOcrPreprocessingImageUnrotateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/preprocessing/image/unrotate/advanced',
    postOcrPreprocessingImageUnrotateAdvancedHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/preprocessing/image/unskew',
    postOcrPreprocessingImageUnskewHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocr/receipts/photo/to/csv',
    postOcrReceiptsPhotoToCsvHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
