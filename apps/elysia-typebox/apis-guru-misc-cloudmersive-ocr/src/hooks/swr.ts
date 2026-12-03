import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOcrKey() {
  return ['ocr'] as const
}

export function getPostOcrImageToLinesWithLocationKey() {
  return ['ocr', '/ocr/image/to/lines-with-location', 'POST'] as const
}

export function usePostOcrImageToLinesWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.image.to)['lines-with-location']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.image.to)['lines-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrImageToLinesWithLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocr.image.to)['lines-with-location']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[0]
        options?: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.image.to)['lines-with-location']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.image.to['lines-with-location'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrImageToWordsWithLocationKey() {
  return ['ocr', '/ocr/image/to/words-with-location', 'POST'] as const
}

export function usePostOcrImageToWordsWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.image.to)['words-with-location']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.image.to)['words-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrImageToWordsWithLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocr.image.to)['words-with-location']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[0]
        options?: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.image.to)['words-with-location']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.image.to['words-with-location'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrImageToTextKey() {
  return ['ocr', '/ocr/image/toText', 'POST'] as const
}

export function usePostOcrImageToText<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.image.toText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ocr.image.toText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.image.toText.post>[0]
      options?: Parameters<typeof client.ocr.image.toText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrImageToTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ocr.image.toText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.image.toText.post>[0]
        options?: Parameters<typeof client.ocr.image.toText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.image.toText.post>[0]
            options?: Parameters<typeof client.ocr.image.toText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.image.toText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPdfToLinesWithLocationKey() {
  return ['ocr', '/ocr/pdf/to/lines-with-location', 'POST'] as const
}

export function usePostOcrPdfToLinesWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.pdf.to)['lines-with-location']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.pdf.to)['lines-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPdfToLinesWithLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocr.pdf.to)['lines-with-location']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[0]
        options?: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.pdf.to)['lines-with-location']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.pdf.to['lines-with-location'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPdfToWordsWithLocationKey() {
  return ['ocr', '/ocr/pdf/to/words-with-location', 'POST'] as const
}

export function usePostOcrPdfToWordsWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.pdf.to)['words-with-location']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.pdf.to)['words-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPdfToWordsWithLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocr.pdf.to)['words-with-location']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[0]
        options?: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.pdf.to)['words-with-location']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.pdf.to['words-with-location'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPdfToTextKey() {
  return ['ocr', '/ocr/pdf/toText', 'POST'] as const
}

export function usePostOcrPdfToText<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.pdf.toText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ocr.pdf.toText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.pdf.toText.post>[0]
      options?: Parameters<typeof client.ocr.pdf.toText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPdfToTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ocr.pdf.toText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.pdf.toText.post>[0]
        options?: Parameters<typeof client.ocr.pdf.toText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.pdf.toText.post>[0]
            options?: Parameters<typeof client.ocr.pdf.toText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.pdf.toText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPhotoRecognizeBusinessCardKey() {
  return ['ocr', '/ocr/photo/recognize/business-card', 'POST'] as const
}

export function usePostOcrPhotoRecognizeBusinessCard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.photo.recognize)['business-card']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.photo.recognize)['business-card']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[0]
      options?: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPhotoRecognizeBusinessCardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocr.photo.recognize)['business-card']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[0]
        options?: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[0]
            options?: Parameters<(typeof client.ocr.photo.recognize)['business-card']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.photo.recognize['business-card'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPhotoRecognizeFormKey() {
  return ['ocr', '/ocr/photo/recognize/form', 'POST'] as const
}

export function usePostOcrPhotoRecognizeForm<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.photo.recognize.form.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.photo.recognize.form.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.photo.recognize.form.post>[0]
      options?: Parameters<typeof client.ocr.photo.recognize.form.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPhotoRecognizeFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.photo.recognize.form.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.photo.recognize.form.post>[0]
        options?: Parameters<typeof client.ocr.photo.recognize.form.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.photo.recognize.form.post>[0]
            options?: Parameters<typeof client.ocr.photo.recognize.form.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.photo.recognize.form.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPhotoRecognizeFormAdvancedKey() {
  return ['ocr', '/ocr/photo/recognize/form/advanced', 'POST'] as const
}

export function usePostOcrPhotoRecognizeFormAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.photo.recognize.form.advanced.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.photo.recognize.form.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[0]
      options?: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPhotoRecognizeFormAdvancedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.photo.recognize.form.advanced.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[0]
        options?: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[0]
            options?: Parameters<typeof client.ocr.photo.recognize.form.advanced.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.photo.recognize.form.advanced.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPhotoRecognizeReceiptKey() {
  return ['ocr', '/ocr/photo/recognize/receipt', 'POST'] as const
}

export function usePostOcrPhotoRecognizeReceipt<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.photo.recognize.receipt.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.photo.recognize.receipt.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.photo.recognize.receipt.post>[0]
      options?: Parameters<typeof client.ocr.photo.recognize.receipt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPhotoRecognizeReceiptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.photo.recognize.receipt.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.photo.recognize.receipt.post>[0]
        options?: Parameters<typeof client.ocr.photo.recognize.receipt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.photo.recognize.receipt.post>[0]
            options?: Parameters<typeof client.ocr.photo.recognize.receipt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.photo.recognize.receipt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPhotoToWordsWithLocationKey() {
  return ['ocr', '/ocr/photo/to/words-with-location', 'POST'] as const
}

export function usePostOcrPhotoToWordsWithLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.photo.to)['words-with-location']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.photo.to)['words-with-location']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[0]
      options?: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPhotoToWordsWithLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocr.photo.to)['words-with-location']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[0]
        options?: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[0]
            options?: Parameters<(typeof client.ocr.photo.to)['words-with-location']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.photo.to['words-with-location'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPhotoToTextKey() {
  return ['ocr', '/ocr/photo/toText', 'POST'] as const
}

export function usePostOcrPhotoToText<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.photo.toText.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ocr.photo.toText.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.photo.toText.post>[0]
      options?: Parameters<typeof client.ocr.photo.toText.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPhotoToTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ocr.photo.toText.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.photo.toText.post>[0]
        options?: Parameters<typeof client.ocr.photo.toText.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.photo.toText.post>[0]
            options?: Parameters<typeof client.ocr.photo.toText.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.photo.toText.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPreprocessingImageBinarizeKey() {
  return ['ocr', '/ocr/preprocessing/image/binarize', 'POST'] as const
}

export function usePostOcrPreprocessingImageBinarize<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPreprocessingImageBinarizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[0]
        options?: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.binarize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.preprocessing.image.binarize.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPreprocessingImageBinarizeAdvancedKey() {
  return ['ocr', '/ocr/preprocessing/image/binarize/advanced', 'POST'] as const
}

export function usePostOcrPreprocessingImageBinarizeAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.advanced.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPreprocessingImageBinarizeAdvancedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.preprocessing.image.binarize.advanced.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[0]
        options?: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.binarize.advanced.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.preprocessing.image.binarize.advanced.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPreprocessingImageGetPageAngleKey() {
  return ['ocr', '/ocr/preprocessing/image/get-page-angle', 'POST'] as const
}

export function usePostOcrPreprocessingImageGetPageAngle<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[0]
      options?: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPreprocessingImageGetPageAngleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[0]
        options?: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocr.preprocessing.image)['get-page-angle']['post']>[0]
            options?: Parameters<
              (typeof client.ocr.preprocessing.image)['get-page-angle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.preprocessing.image['get-page-angle'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPreprocessingImageUnrotateKey() {
  return ['ocr', '/ocr/preprocessing/image/unrotate', 'POST'] as const
}

export function usePostOcrPreprocessingImageUnrotate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPreprocessingImageUnrotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[0]
        options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.preprocessing.image.unrotate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPreprocessingImageUnrotateAdvancedKey() {
  return ['ocr', '/ocr/preprocessing/image/unrotate/advanced', 'POST'] as const
}

export function usePostOcrPreprocessingImageUnrotateAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.advanced.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPreprocessingImageUnrotateAdvancedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.preprocessing.image.unrotate.advanced.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[0]
        options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.unrotate.advanced.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.preprocessing.image.unrotate.advanced.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrPreprocessingImageUnskewKey() {
  return ['ocr', '/ocr/preprocessing/image/unskew', 'POST'] as const
}

export function usePostOcrPreprocessingImageUnskew<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.preprocessing.image.unskew.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.preprocessing.image.unskew.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[0]
      options?: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrPreprocessingImageUnskewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.preprocessing.image.unskew.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[0]
        options?: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[0]
            options?: Parameters<typeof client.ocr.preprocessing.image.unskew.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.preprocessing.image.unskew.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrReceiptsPhotoToCsvKey() {
  return ['ocr', '/ocr/receipts/photo/to/csv', 'POST'] as const
}

export function usePostOcrReceiptsPhotoToCsv<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ocr.receipts.photo.to.csv.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ocr.receipts.photo.to.csv.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[0]
      options?: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrReceiptsPhotoToCsvKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ocr.receipts.photo.to.csv.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[0]
        options?: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[0]
            options?: Parameters<typeof client.ocr.receipts.photo.to.csv.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.receipts.photo.to.csv.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
