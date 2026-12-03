import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiDeletePicKey() {
  return ['api', '/api/delete_pic', 'POST'] as const
}

export function usePostApiDeletePic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete_pic.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.delete_pic.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.delete_pic.post>[0]
      options?: Parameters<typeof client.api.delete_pic.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDeletePicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.delete_pic.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.delete_pic.post>[0]
        options?: Parameters<typeof client.api.delete_pic.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.delete_pic.post>[0]
            options?: Parameters<typeof client.api.delete_pic.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.delete_pic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiInfoKey() {
  return ['api', '/api/info', 'POST'] as const
}

export function usePostApiInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.info.post>[0]
      options?: Parameters<typeof client.api.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.info.post>[0]
        options?: Parameters<typeof client.api.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.info.post>[0]
            options?: Parameters<typeof client.api.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSearchKey() {
  return ['api', '/api/search', 'POST'] as const
}

export function usePostApiSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.search.post>[0]
      options?: Parameters<typeof client.api.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.search.post>[0]
        options?: Parameters<typeof client.api.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.search.post>[0]
            options?: Parameters<typeof client.api.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiUploadPicKey() {
  return ['api', '/api/upload_pic', 'POST'] as const
}

export function usePostApiUploadPic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload_pic.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.upload_pic.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.upload_pic.post>[0]
      options?: Parameters<typeof client.api.upload_pic.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiUploadPicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.upload_pic.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.upload_pic.post>[0]
        options?: Parameters<typeof client.api.upload_pic.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.upload_pic.post>[0]
            options?: Parameters<typeof client.api.upload_pic.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.upload_pic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
