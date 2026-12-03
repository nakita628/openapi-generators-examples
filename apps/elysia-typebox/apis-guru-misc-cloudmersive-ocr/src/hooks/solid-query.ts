import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getOcrKey() {
  return ['ocr'] as const
}

export function getPostOcrImageToLinesWithLocationMutationKey() {
  return ['ocr', '/ocr/image/to/lines-with-location', 'POST'] as const
}

export function getPostOcrImageToLinesWithLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.image.to)['lines-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.image.to)['lines-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrImageToLinesWithLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.image.to['lines-with-location'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrImageToLinesWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.image.to)['lines-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocr.image.to)['lines-with-location']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrImageToLinesWithLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrImageToWordsWithLocationMutationKey() {
  return ['ocr', '/ocr/image/to/words-with-location', 'POST'] as const
}

export function getPostOcrImageToWordsWithLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.image.to)['words-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.image.to)['words-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrImageToWordsWithLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.image.to['words-with-location'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrImageToWordsWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.image.to)['words-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocr.image.to)['words-with-location']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrImageToWordsWithLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrImageToTextMutationKey() {
  return ['ocr', '/ocr/image/toText', 'POST'] as const
}

export function getPostOcrImageToTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.image.toText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ocr.image.toText.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.image.toText.post>[0]
      options?: Parameters<typeof client.ocr.image.toText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrImageToTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.image.toText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrImageToText<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.image.toText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.image.toText.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.image.toText.post>[0]
            options?: Parameters<typeof client.ocr.image.toText.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrImageToTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPdfToLinesWithLocationMutationKey() {
  return ['ocr', '/ocr/pdf/to/lines-with-location', 'POST'] as const
}

export function getPostOcrPdfToLinesWithLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.pdf.to)['lines-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.pdf.to)['lines-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPdfToLinesWithLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.pdf.to['lines-with-location'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPdfToLinesWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.pdf.to)['lines-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocr.pdf.to)['lines-with-location']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPdfToLinesWithLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPdfToWordsWithLocationMutationKey() {
  return ['ocr', '/ocr/pdf/to/words-with-location', 'POST'] as const
}

export function getPostOcrPdfToWordsWithLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.pdf.to)['words-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.pdf.to)['words-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPdfToWordsWithLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.pdf.to['words-with-location'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPdfToWordsWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.pdf.to)['words-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocr.pdf.to)['words-with-location']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPdfToWordsWithLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPdfToTextMutationKey() {
  return ['ocr', '/ocr/pdf/toText', 'POST'] as const
}

export function getPostOcrPdfToTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.pdf.toText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ocr.pdf.toText.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.pdf.toText.post>[0]
      options?: Parameters<typeof client.ocr.pdf.toText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPdfToTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.pdf.toText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPdfToText<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.pdf.toText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ocr.pdf.toText.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.pdf.toText.post>[0]
            options?: Parameters<typeof client.ocr.pdf.toText.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPdfToTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPhotoRecognizeBusinessCardMutationKey() {
  return ['ocr', '/ocr/photo/recognize/business-card', 'POST'] as const
}

export function getPostOcrPhotoRecognizeBusinessCardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.photo.recognize)['business-card']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.photo.recognize)['business-card']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[0]
      options?: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPhotoRecognizeBusinessCardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.photo.recognize['business-card'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPhotoRecognizeBusinessCard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.photo.recognize)['business-card']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocr.photo.recognize)['business-card']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[0]
            options?: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPhotoRecognizeBusinessCardMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPhotoRecognizeFormMutationKey() {
  return ['ocr', '/ocr/photo/recognize/form', 'POST'] as const
}

export function getPostOcrPhotoRecognizeFormMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.photo.recognize.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.photo.recognize.form.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.photo.recognize.form.post>[0]
      options?: Parameters<typeof client.ocr.photo.recognize.form.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPhotoRecognizeFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.photo.recognize.form.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPhotoRecognizeForm<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.photo.recognize.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.photo.recognize.form.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.photo.recognize.form.post>[0]
            options?: Parameters<typeof client.ocr.photo.recognize.form.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPhotoRecognizeFormMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPhotoRecognizeFormAdvancedMutationKey() {
  return ['ocr', '/ocr/photo/recognize/form/advanced', 'POST'] as const
}

export function getPostOcrPhotoRecognizeFormAdvancedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.photo.recognize.form.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.photo.recognize.form.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[0]
      options?: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPhotoRecognizeFormAdvancedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.photo.recognize.form.advanced.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPhotoRecognizeFormAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.photo.recognize.form.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.photo.recognize.form.advanced.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[0]
            options?: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPhotoRecognizeFormAdvancedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPhotoRecognizeReceiptMutationKey() {
  return ['ocr', '/ocr/photo/recognize/receipt', 'POST'] as const
}

export function getPostOcrPhotoRecognizeReceiptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.photo.recognize.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.photo.recognize.receipt.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.photo.recognize.receipt.post>[0]
      options?: Parameters<typeof client.ocr.photo.recognize.receipt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPhotoRecognizeReceiptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.photo.recognize.receipt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPhotoRecognizeReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.photo.recognize.receipt.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.photo.recognize.receipt.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.photo.recognize.receipt.post>[0]
            options?: Parameters<typeof client.ocr.photo.recognize.receipt.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPhotoRecognizeReceiptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPhotoToWordsWithLocationMutationKey() {
  return ['ocr', '/ocr/photo/to/words-with-location', 'POST'] as const
}

export function getPostOcrPhotoToWordsWithLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.photo.to)['words-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.photo.to)['words-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPhotoToWordsWithLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.photo.to['words-with-location'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPhotoToWordsWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.photo.to)['words-with-location']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocr.photo.to)['words-with-location']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPhotoToWordsWithLocationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPhotoToTextMutationKey() {
  return ['ocr', '/ocr/photo/toText', 'POST'] as const
}

export function getPostOcrPhotoToTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.photo.toText.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ocr.photo.toText.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.photo.toText.post>[0]
      options?: Parameters<typeof client.ocr.photo.toText.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPhotoToTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.photo.toText.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPhotoToText<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.photo.toText.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.photo.toText.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.photo.toText.post>[0]
            options?: Parameters<typeof client.ocr.photo.toText.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPhotoToTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPreprocessingImageBinarizeMutationKey() {
  return ['ocr', '/ocr/preprocessing/image/binarize', 'POST'] as const
}

export function getPostOcrPreprocessingImageBinarizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPreprocessingImageBinarizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.preprocessing.image.binarize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPreprocessingImageBinarize<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPreprocessingImageBinarizeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPreprocessingImageBinarizeAdvancedMutationKey() {
  return ['ocr', '/ocr/preprocessing/image/binarize/advanced', 'POST'] as const
}

export function getPostOcrPreprocessingImageBinarizeAdvancedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPreprocessingImageBinarizeAdvancedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.preprocessing.image.binarize.advanced.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPreprocessingImageBinarizeAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.advanced.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPreprocessingImageBinarizeAdvancedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPreprocessingImageGetPageAngleMutationKey() {
  return ['ocr', '/ocr/preprocessing/image/get-page-angle', 'POST'] as const
}

export function getPostOcrPreprocessingImageGetPageAngleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[0]
      options?: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPreprocessingImageGetPageAngleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.preprocessing.image['get-page-angle'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPreprocessingImageGetPageAngle<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[0]
            options?: Parameters<
              (typeof client.ocr.preprocessing.image)['get-page-angle']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPreprocessingImageGetPageAngleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPreprocessingImageUnrotateMutationKey() {
  return ['ocr', '/ocr/preprocessing/image/unrotate', 'POST'] as const
}

export function getPostOcrPreprocessingImageUnrotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPreprocessingImageUnrotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.preprocessing.image.unrotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPreprocessingImageUnrotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPreprocessingImageUnrotateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPreprocessingImageUnrotateAdvancedMutationKey() {
  return ['ocr', '/ocr/preprocessing/image/unrotate/advanced', 'POST'] as const
}

export function getPostOcrPreprocessingImageUnrotateAdvancedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPreprocessingImageUnrotateAdvancedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.preprocessing.image.unrotate.advanced.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPreprocessingImageUnrotateAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.advanced.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.advanced.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPreprocessingImageUnrotateAdvancedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrPreprocessingImageUnskewMutationKey() {
  return ['ocr', '/ocr/preprocessing/image/unskew', 'POST'] as const
}

export function getPostOcrPreprocessingImageUnskewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unskew.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.unskew.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrPreprocessingImageUnskewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.preprocessing.image.unskew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrPreprocessingImageUnskew<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unskew.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.preprocessing.image.unskew.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrPreprocessingImageUnskewMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcrReceiptsPhotoToCsvMutationKey() {
  return ['ocr', '/ocr/receipts/photo/to/csv', 'POST'] as const
}

export function getPostOcrReceiptsPhotoToCsvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.receipts.photo.to.csv.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ocr.receipts.photo.to.csv.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[0]
      options?: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcrReceiptsPhotoToCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.receipts.photo.to.csv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcrReceiptsPhotoToCsv<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.receipts.photo.to.csv.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ocr.receipts.photo.to.csv.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[0]
            options?: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrReceiptsPhotoToCsvMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
