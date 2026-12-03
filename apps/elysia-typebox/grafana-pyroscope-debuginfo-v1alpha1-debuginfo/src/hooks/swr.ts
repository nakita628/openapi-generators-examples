import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDebuginfoV1alpha1DebuginfoServiceKey() {
  return ['debuginfo.v1alpha1.DebuginfoService'] as const
}

export function getPostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
    'POST',
  ] as const
}

export function usePostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDebuginfoV1alpha1DebuginfoServiceDeleteDebuginfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
        >[0]
        options: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['DeleteDebuginfo']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'debuginfo.v1alpha1.DebuginfoService'
        ].DeleteDebuginfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDebuginfoV1alpha1DebuginfoServiceListDebuginfoKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
    'POST',
  ] as const
}

export function usePostDebuginfoV1alpha1DebuginfoServiceListDebuginfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDebuginfoV1alpha1DebuginfoServiceListDebuginfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
        >[0]
        options: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ListDebuginfo']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'debuginfo.v1alpha1.DebuginfoService'
        ].ListDebuginfo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
    'POST',
  ] as const
}

export function usePostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDebuginfoV1alpha1DebuginfoServiceShouldInitiateUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
        >[0]
        options: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['ShouldInitiateUpload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'debuginfo.v1alpha1.DebuginfoService'
        ].ShouldInitiateUpload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDebuginfoV1alpha1DebuginfoServiceUploadFinishedKey() {
  return [
    'debuginfo.v1alpha1.DebuginfoService',
    '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
    'POST',
  ] as const
}

export function usePostDebuginfoV1alpha1DebuginfoServiceUploadFinished<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
      >[0]
      options: Parameters<
        (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDebuginfoV1alpha1DebuginfoServiceUploadFinishedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
        >[0]
        options: Parameters<
          (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
            >[0]
            options: Parameters<
              (typeof client)['debuginfo.v1alpha1.DebuginfoService']['UploadFinished']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'debuginfo.v1alpha1.DebuginfoService'
        ].UploadFinished.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
