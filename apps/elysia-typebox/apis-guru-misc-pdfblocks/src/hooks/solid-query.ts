import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AddPasswordMutationKey() {
  return ['v1', '/v1/add_password', 'POST'] as const
}

export function getPostV1AddPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.add_password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.add_password.post>[0]
      options?: Parameters<typeof client.v1.add_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AddPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.add_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AddPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.add_password.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.add_password.post>[0]
            options?: Parameters<typeof client.v1.add_password.post>[1]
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
    const mutationDefaults = getPostV1AddPasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1AddRestrictionsMutationKey() {
  return ['v1', '/v1/add_restrictions', 'POST'] as const
}

export function getPostV1AddRestrictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_restrictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.add_restrictions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.add_restrictions.post>[0]
      options?: Parameters<typeof client.v1.add_restrictions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AddRestrictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.add_restrictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AddRestrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_restrictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.add_restrictions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.add_restrictions.post>[0]
            options?: Parameters<typeof client.v1.add_restrictions.post>[1]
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
    const mutationDefaults = getPostV1AddRestrictionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1AddWatermarkImageMutationKey() {
  return ['v1', '/v1/add_watermark/image', 'POST'] as const
}

export function getPostV1AddWatermarkImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_watermark.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.add_watermark.image.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.add_watermark.image.post>[0]
      options?: Parameters<typeof client.v1.add_watermark.image.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AddWatermarkImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.add_watermark.image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AddWatermarkImage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_watermark.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.add_watermark.image.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.add_watermark.image.post>[0]
            options?: Parameters<typeof client.v1.add_watermark.image.post>[1]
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
    const mutationDefaults = getPostV1AddWatermarkImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1AddWatermarkTextMutationKey() {
  return ['v1', '/v1/add_watermark/text', 'POST'] as const
}

export function getPostV1AddWatermarkTextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_watermark.text.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.add_watermark.text.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.add_watermark.text.post>[0]
      options?: Parameters<typeof client.v1.add_watermark.text.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AddWatermarkTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.add_watermark.text.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1AddWatermarkText<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_watermark.text.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.add_watermark.text.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.add_watermark.text.post>[0]
            options?: Parameters<typeof client.v1.add_watermark.text.post>[1]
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
    const mutationDefaults = getPostV1AddWatermarkTextMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ExtractPagesMutationKey() {
  return ['v1', '/v1/extract_pages', 'POST'] as const
}

export function getPostV1ExtractPagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.extract_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.extract_pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.extract_pages.post>[0]
      options?: Parameters<typeof client.v1.extract_pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ExtractPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.extract_pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ExtractPages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.extract_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.extract_pages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.extract_pages.post>[0]
            options?: Parameters<typeof client.v1.extract_pages.post>[1]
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
    const mutationDefaults = getPostV1ExtractPagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1MergeDocumentsMutationKey() {
  return ['v1', '/v1/merge_documents', 'POST'] as const
}

export function getPostV1MergeDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.merge_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.merge_documents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.merge_documents.post>[0]
      options?: Parameters<typeof client.v1.merge_documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MergeDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.merge_documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1MergeDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.merge_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.merge_documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.merge_documents.post>[0]
            options?: Parameters<typeof client.v1.merge_documents.post>[1]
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
    const mutationDefaults = getPostV1MergeDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1RemovePagesMutationKey() {
  return ['v1', '/v1/remove_pages', 'POST'] as const
}

export function getPostV1RemovePagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.remove_pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.remove_pages.post>[0]
      options?: Parameters<typeof client.v1.remove_pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RemovePagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.remove_pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RemovePages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.remove_pages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.remove_pages.post>[0]
            options?: Parameters<typeof client.v1.remove_pages.post>[1]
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
    const mutationDefaults = getPostV1RemovePagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1RemovePasswordMutationKey() {
  return ['v1', '/v1/remove_password', 'POST'] as const
}

export function getPostV1RemovePasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.remove_password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.remove_password.post>[0]
      options?: Parameters<typeof client.v1.remove_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RemovePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.remove_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RemovePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.remove_password.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.remove_password.post>[0]
            options?: Parameters<typeof client.v1.remove_password.post>[1]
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
    const mutationDefaults = getPostV1RemovePasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1RemoveRestrictionsMutationKey() {
  return ['v1', '/v1/remove_restrictions', 'POST'] as const
}

export function getPostV1RemoveRestrictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_restrictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.remove_restrictions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.remove_restrictions.post>[0]
      options?: Parameters<typeof client.v1.remove_restrictions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RemoveRestrictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.remove_restrictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RemoveRestrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_restrictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.remove_restrictions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.remove_restrictions.post>[0]
            options?: Parameters<typeof client.v1.remove_restrictions.post>[1]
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
    const mutationDefaults = getPostV1RemoveRestrictionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1RemoveSignaturesMutationKey() {
  return ['v1', '/v1/remove_signatures', 'POST'] as const
}

export function getPostV1RemoveSignaturesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_signatures.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.remove_signatures.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.remove_signatures.post>[0]
      options?: Parameters<typeof client.v1.remove_signatures.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RemoveSignaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.remove_signatures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RemoveSignatures<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_signatures.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.remove_signatures.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.remove_signatures.post>[0]
            options?: Parameters<typeof client.v1.remove_signatures.post>[1]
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
    const mutationDefaults = getPostV1RemoveSignaturesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ReversePagesMutationKey() {
  return ['v1', '/v1/reverse_pages', 'POST'] as const
}

export function getPostV1ReversePagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reverse_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reverse_pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.reverse_pages.post>[0]
      options?: Parameters<typeof client.v1.reverse_pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ReversePagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.reverse_pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ReversePages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reverse_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reverse_pages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.reverse_pages.post>[0]
            options?: Parameters<typeof client.v1.reverse_pages.post>[1]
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
    const mutationDefaults = getPostV1ReversePagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1RotatePagesMutationKey() {
  return ['v1', '/v1/rotate_pages', 'POST'] as const
}

export function getPostV1RotatePagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rotate_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.rotate_pages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.rotate_pages.post>[0]
      options?: Parameters<typeof client.v1.rotate_pages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RotatePagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.rotate_pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1RotatePages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rotate_pages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.rotate_pages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.rotate_pages.post>[0]
            options?: Parameters<typeof client.v1.rotate_pages.post>[1]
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
    const mutationDefaults = getPostV1RotatePagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
