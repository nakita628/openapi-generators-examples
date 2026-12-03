import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiDeletePicMutationKey() {
  return ['api', '/api/delete_pic', 'POST'] as const
}

export function getPostApiDeletePicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete_pic.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.delete_pic.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.delete_pic.post>[0]
      options?: Parameters<typeof client.api.delete_pic.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDeletePicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.delete_pic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiDeletePic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.delete_pic.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.delete_pic.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.delete_pic.post>[0]
          options?: Parameters<typeof client.api.delete_pic.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDeletePicMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiInfoMutationKey() {
  return ['api', '/api/info', 'POST'] as const
}

export function getPostApiInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.info.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.info.post>[0]
      options?: Parameters<typeof client.api.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.info.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.info.post>[0]
          options?: Parameters<typeof client.api.info.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiSearchMutationKey() {
  return ['api', '/api/search', 'POST'] as const
}

export function getPostApiSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.search.post>[0]
      options?: Parameters<typeof client.api.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.api.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.search.post>[0]
          options?: Parameters<typeof client.api.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApiUploadPicMutationKey() {
  return ['api', '/api/upload_pic', 'POST'] as const
}

export function getPostApiUploadPicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload_pic.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.upload_pic.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.upload_pic.post>[0]
      options?: Parameters<typeof client.api.upload_pic.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadPicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload_pic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiUploadPic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload_pic.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.upload_pic.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.upload_pic.post>[0]
          options?: Parameters<typeof client.api.upload_pic.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiUploadPicMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
