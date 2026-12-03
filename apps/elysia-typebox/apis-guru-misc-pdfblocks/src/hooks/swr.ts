import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AddPasswordKey() {
  return ['v1', '/v1/add_password', 'POST'] as const
}

export function usePostV1AddPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_password.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.add_password.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.add_password.post>[0]
      options?: Parameters<typeof client.v1.add_password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AddPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.add_password.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.add_password.post>[0]
        options?: Parameters<typeof client.v1.add_password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.add_password.post>[0]
            options?: Parameters<typeof client.v1.add_password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.add_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AddRestrictionsKey() {
  return ['v1', '/v1/add_restrictions', 'POST'] as const
}

export function usePostV1AddRestrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_restrictions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.add_restrictions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.add_restrictions.post>[0]
      options?: Parameters<typeof client.v1.add_restrictions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AddRestrictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.add_restrictions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.add_restrictions.post>[0]
        options?: Parameters<typeof client.v1.add_restrictions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.add_restrictions.post>[0]
            options?: Parameters<typeof client.v1.add_restrictions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.add_restrictions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AddWatermarkImageKey() {
  return ['v1', '/v1/add_watermark/image', 'POST'] as const
}

export function usePostV1AddWatermarkImage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_watermark.image.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.add_watermark.image.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.add_watermark.image.post>[0]
      options?: Parameters<typeof client.v1.add_watermark.image.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AddWatermarkImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.add_watermark.image.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.add_watermark.image.post>[0]
        options?: Parameters<typeof client.v1.add_watermark.image.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.add_watermark.image.post>[0]
            options?: Parameters<typeof client.v1.add_watermark.image.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.add_watermark.image.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AddWatermarkTextKey() {
  return ['v1', '/v1/add_watermark/text', 'POST'] as const
}

export function usePostV1AddWatermarkText<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.add_watermark.text.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.add_watermark.text.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.add_watermark.text.post>[0]
      options?: Parameters<typeof client.v1.add_watermark.text.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AddWatermarkTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.add_watermark.text.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.add_watermark.text.post>[0]
        options?: Parameters<typeof client.v1.add_watermark.text.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.add_watermark.text.post>[0]
            options?: Parameters<typeof client.v1.add_watermark.text.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.add_watermark.text.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ExtractPagesKey() {
  return ['v1', '/v1/extract_pages', 'POST'] as const
}

export function usePostV1ExtractPages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.extract_pages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.extract_pages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.extract_pages.post>[0]
      options?: Parameters<typeof client.v1.extract_pages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExtractPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.extract_pages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.extract_pages.post>[0]
        options?: Parameters<typeof client.v1.extract_pages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.extract_pages.post>[0]
            options?: Parameters<typeof client.v1.extract_pages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.extract_pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1MergeDocumentsKey() {
  return ['v1', '/v1/merge_documents', 'POST'] as const
}

export function usePostV1MergeDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.merge_documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.merge_documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.merge_documents.post>[0]
      options?: Parameters<typeof client.v1.merge_documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MergeDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.merge_documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.merge_documents.post>[0]
        options?: Parameters<typeof client.v1.merge_documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.merge_documents.post>[0]
            options?: Parameters<typeof client.v1.merge_documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.merge_documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RemovePagesKey() {
  return ['v1', '/v1/remove_pages', 'POST'] as const
}

export function usePostV1RemovePages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_pages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.remove_pages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.remove_pages.post>[0]
      options?: Parameters<typeof client.v1.remove_pages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RemovePagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.remove_pages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.remove_pages.post>[0]
        options?: Parameters<typeof client.v1.remove_pages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.remove_pages.post>[0]
            options?: Parameters<typeof client.v1.remove_pages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.remove_pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RemovePasswordKey() {
  return ['v1', '/v1/remove_password', 'POST'] as const
}

export function usePostV1RemovePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_password.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.remove_password.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.remove_password.post>[0]
      options?: Parameters<typeof client.v1.remove_password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RemovePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.remove_password.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.remove_password.post>[0]
        options?: Parameters<typeof client.v1.remove_password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.remove_password.post>[0]
            options?: Parameters<typeof client.v1.remove_password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.remove_password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RemoveRestrictionsKey() {
  return ['v1', '/v1/remove_restrictions', 'POST'] as const
}

export function usePostV1RemoveRestrictions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_restrictions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.remove_restrictions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.remove_restrictions.post>[0]
      options?: Parameters<typeof client.v1.remove_restrictions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RemoveRestrictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.remove_restrictions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.remove_restrictions.post>[0]
        options?: Parameters<typeof client.v1.remove_restrictions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.remove_restrictions.post>[0]
            options?: Parameters<typeof client.v1.remove_restrictions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.remove_restrictions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RemoveSignaturesKey() {
  return ['v1', '/v1/remove_signatures', 'POST'] as const
}

export function usePostV1RemoveSignatures<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.remove_signatures.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.remove_signatures.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.remove_signatures.post>[0]
      options?: Parameters<typeof client.v1.remove_signatures.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RemoveSignaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.remove_signatures.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.remove_signatures.post>[0]
        options?: Parameters<typeof client.v1.remove_signatures.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.remove_signatures.post>[0]
            options?: Parameters<typeof client.v1.remove_signatures.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.remove_signatures.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ReversePagesKey() {
  return ['v1', '/v1/reverse_pages', 'POST'] as const
}

export function usePostV1ReversePages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reverse_pages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.reverse_pages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.reverse_pages.post>[0]
      options?: Parameters<typeof client.v1.reverse_pages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ReversePagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.reverse_pages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.reverse_pages.post>[0]
        options?: Parameters<typeof client.v1.reverse_pages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.reverse_pages.post>[0]
            options?: Parameters<typeof client.v1.reverse_pages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.reverse_pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RotatePagesKey() {
  return ['v1', '/v1/rotate_pages', 'POST'] as const
}

export function usePostV1RotatePages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rotate_pages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.rotate_pages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.rotate_pages.post>[0]
      options?: Parameters<typeof client.v1.rotate_pages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RotatePagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.rotate_pages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.rotate_pages.post>[0]
        options?: Parameters<typeof client.v1.rotate_pages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.rotate_pages.post>[0]
            options?: Parameters<typeof client.v1.rotate_pages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.rotate_pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
