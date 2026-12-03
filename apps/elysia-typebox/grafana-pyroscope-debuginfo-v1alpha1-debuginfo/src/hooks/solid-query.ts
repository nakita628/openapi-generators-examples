import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getDebuginfoV1alpha1DebuginfoServiceKey() {
  return ['debuginfo.v1alpha1.DebuginfoService'] as const
}

export function getPostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoMutationKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
    'POST',
  ] as const
}

export function getPostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'debuginfo.v1alpha1.DebuginfoService'
      ].DeleteDebuginfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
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
    const mutationDefaults = getPostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoMutationOptions<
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

export function getPostDebuginfoV1alpha1DebuginfoServiceListDebuginfoMutationKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
    'POST',
  ] as const
}

export function getPostDebuginfoV1alpha1DebuginfoServiceListDebuginfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebuginfoV1alpha1DebuginfoServiceListDebuginfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'debuginfo.v1alpha1.DebuginfoService'
      ].ListDebuginfo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebuginfoV1alpha1DebuginfoServiceListDebuginfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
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
    const mutationDefaults = getPostDebuginfoV1alpha1DebuginfoServiceListDebuginfoMutationOptions<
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

export function getPostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadMutationKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
    'POST',
  ] as const
}

export function getPostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'debuginfo.v1alpha1.DebuginfoService'
      ].ShouldInitiateUpload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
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
    const mutationDefaults =
      getPostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadMutationOptions<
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

export function getPostDebuginfoV1alpha1DebuginfoServiceUploadFinishedMutationKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
    'POST',
  ] as const
}

export function getPostDebuginfoV1alpha1DebuginfoServiceUploadFinishedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDebuginfoV1alpha1DebuginfoServiceUploadFinishedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'debuginfo.v1alpha1.DebuginfoService'
      ].UploadFinished.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDebuginfoV1alpha1DebuginfoServiceUploadFinished<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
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
    const mutationDefaults = getPostDebuginfoV1alpha1DebuginfoServiceUploadFinishedMutationOptions<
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
